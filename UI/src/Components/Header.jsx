import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import './Header.css'

const SITE_NAME = 'Tendril'

// Placeholder data: replace with real unread counts / notifications from your backend.
const NAV_ITEMS = [
    {
        to: '/', label: 'Chats', badge: 3,
        icon: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
    },
    {
        to: '/contacts', label: 'Contacts',
        icon: (
            <>
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5A6.5 6.5 0 0 1 21.5 20" />
            </>
        ),
    },
    {
        to: '/calls', label: 'Calls',
        icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    },
]

const NOTIFICATIONS = [
    { id: 1, text: 'Maya sent you a friend request', time: '5m' },
    { id: 2, text: 'Dev mentioned you in Study group', time: '1h' },
    { id: 3, text: 'You were added to Project team', time: 'Yesterday' },
]

const STATUSES = [
    { key: 'online', label: 'Online' },
    { key: 'away', label: 'Away' },
    { key: 'dnd', label: 'Do not disturb' },
]

const Header = ({ userResponse, onNewChat, setUserResponse }) => {
    const [openMenu, setOpenMenu] = useState(null) // 'notifications' | 'account' | null
    const [status, setStatus] = useState('online')
    const searchRef = useRef(null)
    const rightRef = useRef(null)
    const isMac = typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform)

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                searchRef.current?.focus()
            }
            if (e.key === 'Escape') setOpenMenu(null)
        }
        const onMouseDown = (e) => {
            if (rightRef.current && !rightRef.current.contains(e.target)) setOpenMenu(null)
        }
        document.addEventListener('keydown', onKeyDown)
        document.addEventListener('mousedown', onMouseDown)
        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.removeEventListener('mousedown', onMouseDown)
        }
    }, [])

    const toggleMenu = (name) => setOpenMenu((prev) => (prev === name ? null : name))

    const navigate = useNavigate();

    const onLogout = () => {

        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');

        setUserResponse(null);

        navigate('/');
    }

    return (
        <header className="header">
            <div className="left-section">
                <Link to="/" className="header-link brand" id='logo-image-main'>
                    <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true">
                        <path d="M16 3C8.8 3 3 8.4 3 15c0 3.2 1.4 6.1 3.7 8.2l-1.2 5.3c-.2.7.5 1.2 1.1.9l5.1-2.6c1.4.4 2.8.6 4.3.6 7.2 0 13-5.4 13-12S23.2 3 16 3z" fill="currentColor" />
                        <path className="leaf" d="M10 21c0-5 3.5-8.5 11-9 0 6-3.5 10-9.5 9.5M10 21l6-5" />
                    </svg>
                    <span className="brand-name">{SITE_NAME}</span>
                </Link>
            </div>

            {userResponse && (
                <nav className="nav-tabs" aria-label="Main">
                    {NAV_ITEMS.map((item) => (
                        <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav-tab header-link">
                            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg>
                            <span className="nav-tab-label">{item.label}</span>
                            {item.badge > 0 && <span className="tab-badge">{item.badge}</span>}
                        </NavLink>
                    ))}
                </nav>
            )}

            {userResponse && (
                <div className="middle-section">
                    <svg className="search-icon icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input ref={searchRef} className="search-bar" type="search" placeholder="Search chats and people" name='searchbar' aria-label="Search chats and people" />
                    <kbd className="search-hint">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
                </div>
            )}

            <div className="right-section" ref={rightRef}>
                {userResponse && (
                    <>
                        <button className="new-chat-button" onClick={onNewChat}>
                            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            <span className="new-chat-label">New chat</span>
                        </button>

                        <div className="menu-wrap">
                            <button
                                className="icon-button"
                                aria-label="Notifications"
                                aria-haspopup="true"
                                aria-expanded={openMenu === 'notifications'}
                                onClick={() => toggleMenu('notifications')}
                            >
                                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                                    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
                                </svg>
                                <span className="notification-badge">{NOTIFICATIONS.length}</span>
                            </button>

                            {openMenu === 'notifications' && (
                                <div className="dropdown notification-dropdown">
                                    <p className="dropdown-title">Notifications</p>
                                    <ul className="notification-list">
                                        {NOTIFICATIONS.map((n) => (
                                            <li key={n.id} className="notification-item">
                                                <span>{n.text}</span>
                                                <span className="notification-time">{n.time}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </>
                )}

                {userResponse ?
                    <div className="menu-wrap">
                        <Link to="/account" className="account-link header-link">
                            <span className="avatar-chip">
                                {userResponse.name?.charAt(0)}
                                <span className={`status-dot status-${status}`} />
                            </span>
                            <div>{userResponse.name}</div>
                        </Link>
                        <button
                            className="chevron-button"
                            aria-label="Account menu"
                            aria-haspopup="true"
                            aria-expanded={openMenu === 'account'}
                            onClick={() => toggleMenu('account')}
                        >
                            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </button>

                        {openMenu === 'account' && (
                            <div className="dropdown account-dropdown">
                                <p className="dropdown-label">Set your status</p>
                                {STATUSES.map((s) => (
                                    <button
                                        key={s.key}
                                        className={`menu-item ${status === s.key ? 'selected' : ''}`}
                                        onClick={() => { setStatus(s.key); setOpenMenu(null) }}
                                    >
                                        <span className={`status-dot status-${s.key}`} />
                                        {s.label}
                                    </button>
                                ))}
                                <div className="dropdown-divider" />
                                <button className="menu-item" onClick={() => { setOpenMenu(null); onLogout?.() }}>
                                    Log out
                                </button>
                            </div>
                        )}
                    </div>
                    :
                    <Link to="signup" className="signup-link header-link">
                        <div>Sign Up</div>
                    </Link>}
            </div>
        </header>
    )
}
export default Header