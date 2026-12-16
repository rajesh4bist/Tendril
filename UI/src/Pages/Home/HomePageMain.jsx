import { useEffect, useRef, useState } from 'react'
import './HomePageMain.css'

// Placeholder data so the layout has something to show.
// Replace with data from your backend / socket connection later.
const SAMPLE_CHATS = [
    {
        id: 1, name: 'Maya', status: 'Online', online: true, unread: 2, time: '2:41 PM',
        preview: 'Can you send the notes from today?',
        messages: [
            { id: 1, from: 'them', text: 'Are you going to the lab session tomorrow?', time: '2:36 PM' },
            { id: 2, from: 'me', text: 'Yes, 10 sharp. I will bring the report.', time: '2:38 PM' },
            { id: 3, from: 'them', text: 'Can you send the notes from today?', time: '2:41 PM' },
        ],
    },
    {
        id: 2, name: 'Study group', isGroup: true, status: '5 members', unread: 0, time: '1:15 PM',
        preview: 'Dev: the exam moved to Friday',
        messages: [
            { id: 1, from: 'them', text: 'Dev: the exam moved to Friday', time: '1:15 PM' },
        ],
    },
    {
        id: 3, name: 'Dev', status: 'Last seen 1h ago', unread: 1, time: '11:02 AM',
        preview: 'Pushed the latest changes',
        messages: [
            { id: 1, from: 'them', text: 'Pushed the latest changes', time: '11:02 AM' },
        ],
    },
    {
        id: 4, name: 'Project team', isGroup: true, status: '3 members', unread: 0, time: 'Yesterday',
        preview: 'You: Demo is ready',
        messages: [
            { id: 1, from: 'me', text: 'Demo is ready', time: 'Yesterday' },
        ],
    },
]

const FILTERS = ['All', 'Unread', 'Groups']

const Avatar = ({ name, isGroup, online }) => (
    <div className={`avatar ${isGroup ? 'avatar-group' : ''}`}>
        {name.charAt(0)}
        {online && <span className="online-dot" />}
    </div>
)

const HomePage = () => {
    const [chats, setChats] = useState(SAMPLE_CHATS)
    const [activeId, setActiveId] = useState(null)
    const [filter, setFilter] = useState('All')
    const [draft, setDraft] = useState('')
    const endRef = useRef(null)

    const activeChat = chats.find((c) => c.id === activeId)

    const visibleChats = chats.filter((c) => {
        if (filter === 'Unread') return c.unread > 0
        if (filter === 'Groups') return c.isGroup
        return true
    })

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [activeId, activeChat?.messages.length])

    const openChat = (id) => {
        setActiveId(id)
        setChats((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)))
    }

    const sendMessage = (e) => {
        e.preventDefault()
        const text = draft.trim()
        if (!text || !activeChat) return
        const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        const message = { id: Date.now(), from: 'me', text, time }
        setChats((prev) =>
            prev.map((c) =>
                c.id === activeId
                    ? { ...c, preview: `You: ${text}`, time, messages: [...c.messages, message] }
                    : c
            )
        )
        setDraft('')
    }

    return (
        <div className={`home-page ${activeChat ? 'chat-open' : ''}`}>
            <aside className="conversation-list" aria-label="Conversations">
                <div className="list-top">
                    <h1 className="list-title">Chats</h1>
                    <div className="filter-tabs">
                        {FILTERS.map((f) => (
                            <button
                                key={f}
                                className={`filter-tab ${filter === f ? 'active' : ''}`}
                                aria-pressed={filter === f}
                                onClick={() => setFilter(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <ul className="conversations">
                    {visibleChats.length === 0 && <li className="list-empty">Nothing here yet.</li>}
                    {visibleChats.map((chat) => (
                        <li key={chat.id}>
                            <button
                                className={`conversation ${chat.id === activeId ? 'active' : ''}`}
                                onClick={() => openChat(chat.id)}
                            >
                                <Avatar name={chat.name} isGroup={chat.isGroup} online={chat.online} />
                                <div className="conversation-body">
                                    <div className="conversation-row">
                                        <span className="conversation-name">{chat.name}</span>
                                        <span className="conversation-time">{chat.time}</span>
                                    </div>
                                    <div className="conversation-row">
                                        <span className="conversation-preview">{chat.preview}</span>
                                        {chat.unread > 0 && <span className="unread-count">{chat.unread}</span>}
                                    </div>
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>

            <section className="chat-window">
                {activeChat ? (
                    <>
                        <div className="chat-window-header">
                            <button className="back-button" aria-label="Back to chats" onClick={() => setActiveId(null)}>
                                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m15 18-6-6 6-6" />
                                </svg>
                            </button>
                            <Avatar name={activeChat.name} isGroup={activeChat.isGroup} online={activeChat.online} />
                            <div>
                                <h2 className="chat-title">{activeChat.name}</h2>
                                <p className="chat-status">{activeChat.status}</p>
                            </div>
                        </div>

                        <div className="messages">
                            {activeChat.messages.map((m) => (
                                <div key={m.id} className={`message-row ${m.from === 'me' ? 'from-me' : 'from-them'}`}>
                                    <div className="bubble">
                                        {m.text}
                                        <span className="bubble-time">{m.time}</span>
                                    </div>
                                </div>
                            ))}
                            <div ref={endRef} />
                        </div>

                        <form className="composer" onSubmit={sendMessage}>
                            <input
                                className="composer-input"
                                type="text"
                                placeholder="Write a message"
                                aria-label="Write a message"
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                            />
                            <button className="send-button" type="submit" aria-label="Send message" disabled={!draft.trim()}>
                                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M22 2 11 13" />
                                    <path d="M22 2 15 22l-4-9-9-4z" />
                                </svg>
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="chat-empty">
                        <h2 className="chat-empty-title">Pick a chat to start talking</h2>
                        <p className="chat-empty-text">Choose a conversation on the left, or use New chat in the top bar.</p>
                    </div>
                )}
            </section>
        </div>
    )
}

export default HomePage