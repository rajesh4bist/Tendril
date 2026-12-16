import { Link, useNavigate } from 'react-router'
import axios from 'axios'
import './Auth.css'
import { useState } from 'react'

const SignUpMain = ({ userResponse, setUserResponse }) => {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [loading, setLoading] = useState(false);
    const [match, setMatch] = useState(true);
    const [error, setError] = useState(null);
    const [showGraceModal, setShowGraceModal] = useState(false);
    const navigate = useNavigate();

    const takeUser = (e) => {
        const { name, value } = e.target;

        setUser(prev => ({
            ...prev,
            [name]: value
        }));
        if (name === "password" || name === "confirmPassword") {
            setMatch(true);
        }
        if (name === "email") {
            setError(null);
        }
    }

    const submit = async (e) => {
        e.preventDefault();
        setError(null);
        if (user.password !== user.confirmPassword) {
            console.log("passwords don't match");
            setMatch(false);
            return;
        }

        setLoading(true);
        setMatch(true);

        try {
            const response = await axios.post(
                'http://localhost:8080/users/signup',
                user
            );
            setUserResponse(response.data)
            console.log(response.data);
            navigate("/", { replace: true });
        } catch (error) {

            const response = error.response?.data;

            if (response?.code === "ACCOUNT_PENDING_DELETION") {
                setShowGraceModal(true);
            } else {
                setError(
                    response?.message || "Unable to connect to server"
                );
            }

            console.error(error);

        } finally {
            setLoading(false);
        }
    }



    return (
        <div className="auth-page">
            <title>Sign Up for Tendril</title>

            <div className="auth-layout">

                <section className="auth-intro">
                    <Link to="/" className="auth-brand">
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                            <path d="M16 3C8.8 3 3 8.4 3 15c0 3.2 1.4 6.1 3.7 8.2l-1.2 5.3c-.2.7.5 1.2 1.1.9l5.1-2.6c1.4.4 2.8.6 4.3.6 7.2 0 13-5.4 13-12S23.2 3 16 3z" fill="currentColor" />
                            <path d="M10 21c0-5 3.5-8.5 11-9 0 6-3.5 10-9.5 9.5M10 21l6-5" fill="none" stroke="#f6f3ec" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        <span>Tendril</span>
                    </Link>

                    <div className="intro-content">
                        <h1>Good conversations deserve a place to grow.</h1>
                        <p className="intro-description">
                            The best conversations aren't about how many people
                            are listening. They're about who you're talking to.
                        </p>
                    </div>
                </section>

                <section className="auth-form-section">
                    <div className="auth-card signup-auth-card">
                        <div className="auth-card-heading">
                            <h2>Create your account</h2>
                            <p>Join Tendril and start a conversation.</p>
                        </div>

                        <form className="auth-form" onSubmit={submit}>
                            <div className="auth-field">
                                <label htmlFor="signup-name">Full name</label>
                                <input
                                    id="signup-name"
                                    type="text"
                                    placeholder="Your name"
                                    name="name"
                                    value={user.name}
                                    onChange={takeUser}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label htmlFor="signup-email">Email address</label>
                                <input
                                    id="signup-email"
                                    type="email"
                                    placeholder="you@example.com"
                                    name="email"
                                    value={user.email}
                                    onChange={takeUser}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label htmlFor="signup-password">Password</label>
                                <input
                                    id="signup-password"
                                    type="password"
                                    placeholder="Create a password"
                                    name="password"
                                    value={user.password}
                                    onChange={takeUser}
                                    required
                                />
                            </div>

                            <div className="auth-field">
                                <label htmlFor="signup-confirm">Confirm password</label>
                                <input
                                    id="signup-confirm"
                                    type="password"
                                    placeholder="Enter your password again"
                                    name="confirmPassword"
                                    value={user.confirmPassword}
                                    onChange={takeUser}
                                    required
                                />
                            </div>

                            {!match && (
                                <p className="auth-error">Passwords don't match.</p>
                            )}

                            {error && (
                                <p className="auth-error">{error}</p>
                            )}

                            {showGraceModal && (
                                <div className="auth-modal-overlay">
                                    <div className="auth-modal">
                                        <h2>Account Scheduled for Deletion</h2>

                                        <p>
                                            An account with this email address already exists and is
                                            currently pending deletion.
                                        </p>

                                        <p>
                                            <strong>To restore your account,</strong> simply log in with your
                                            existing credentials before the 30-day recovery period ends.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => navigate("/", { replace: true })}
                                        >
                                            Go to Login
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setShowGraceModal(false)}
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            )}


                            <button
                                className="auth-submit"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Creating account..." : "Create account"}
                            </button>
                        </form>

                        <div className="auth-switch">
                            Already have an account?
                            <Link to="/">Log in</Link>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    )

}
export default SignUpMain