import { Link } from 'react-router'
import './HeaderMain.css'

const SITE_NAME = 'Tendril'

const Header = ({ userResponse, onNewChat }) => {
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
                <div className="middle-section">
                    <svg className="search-icon icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input className="search-bar" type="search" placeholder="Search chats and people" name='searchbar' aria-label="Search chats and people" />
                </div>
            )}

            <div className="right-section">
                {userResponse && (
                    <>
                        <button className="new-chat-button" onClick={onNewChat}>
                            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            <span className="new-chat-label">New chat</span>
                        </button>

                        <button className="icon-button" aria-label="Notifications">
                            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.7 21a2 2 0 0 1-3.4 0" />
                            </svg>
                            <span className="notification-badge">3</span>
                        </button>
                    </>
                )}

                {userResponse ?
                    <Link to="/account" className="account-link header-link">
                        <div>{userResponse.name}</div>
                    </Link>
                    :
                    <Link to="signup" className="signup-link header-link">
                        <div>Sign Up</div>
                    </Link>}
            </div>
        </header>
    )
}
export default Header