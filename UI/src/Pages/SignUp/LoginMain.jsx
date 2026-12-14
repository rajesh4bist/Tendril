import { Link, useNavigate } from 'react-router'
import './Auth.css'
import axios from 'axios'
import { useState } from 'react'

const LoginMain = ({ setUserResponse }) => {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    })
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);


    const takeUser = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
        setError('');
    }


    const submit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const response = await axios.post("http://localhost:8080/users/login", user);

            console.log(response.data);
            setUserResponse(response.data);
            navigate("/", { replace: true });

        } catch (error) {
            setError(error.response?.data || "Unable to connect to server");
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="auth-page">
            <div className="auth-layout">

                <section className="auth-intro">
                    <Link to="/" className="auth-brand">
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                            <path d="M16 3C8.8 3 3 8.4 3 15c0 3.2 1.4 6.1 3.7 8.2l-1.2 5.3c-.2.7.5 1.2 1.1.9l5.1-2.6c1.4.4 2.8.6 4.3.6 7.2 0 13-5.4 13-12S23.2 3 16 3z" fill="currentColor" />
                            <path d="M10 21c0-5 3.5-8.5 11-9 0 6-3.5 10-9.5 9.5M10 21l6-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        <span>Tendril</span>
                    </Link>

                    <div className="intro-content">
                        <span className="intro-eyebrow">GOOD TO HAVE YOU BACK</span>
                        <h1>Some conversations are worth coming back to.</h1>
                        <p className="intro-description">
                            Your people, your conversations, your space.
                            Pick up right where you left off.
                        </p>

                        <div className="quote-card">
                            <span className="quote-mark">“</span>
                            <p>
                                The most meaningful things in life
                                often begin with a simple hello.
                            </p>
                            <span className="quote-author">— The Tendril philosophy</span>
                        </div>
                    </div>

                    <p className="intro-footer">Tendril · Made for conversations.</p>
                </section>

                <section className="auth-form-section">
                    <div className="auth-card login-auth-card">
                        <div className="auth-card-heading">
                            <span className="card-eyebrow">WELCOME BACK</span>
                            <h2>Log in to Tendril</h2>
                            <p>We saved you a place.</p>
                        </div>

                        <form className="auth-form" onSubmit={submit}>
                            <div className="auth-field">
                                <label htmlFor="login-email">Email address</label>
                                <input
                                    id="login-email"
                                    type="email"
                                    placeholder="you@example.com"
                                    name="email"
                                    value={user.email}
                                    onChange={takeUser}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label htmlFor="login-password">Password</label>
                                <input
                                    id="login-password"
                                    type="password"
                                    placeholder="Enter your password"
                                    name="password"
                                    value={user.password}
                                    onChange={takeUser}
                                    required
                                />
                            </div>

                            <div className="login-options">
                                <Link to="#" className="login-forgot">
                                    Forgot password?
                                </Link>
                            </div>

                            {error && (
                                <p className="auth-error">{error}</p>
                            )}

                            <button
                                className="auth-submit"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Log in"}
                                {!loading && <span>→</span>}
                            </button>
                        </form>

                        <div className="auth-switch">
                            Don't have an account?
                            <Link to="/signup">Create one</Link>
                        </div>
                    </div>

                    <p className="auth-bottom-note">
                        Good conversations are always worth continuing.
                    </p>
                </section>

            </div>
        </div>
    )

}
export default LoginMain