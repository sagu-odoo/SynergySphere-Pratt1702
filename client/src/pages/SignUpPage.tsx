import "../styles/SignUpPage.css";
import bg from "../assets/bg.jpg";
import {useState} from "react";
import { Link } from "react-router-dom";
export default function SignUpPage(){
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Signup form submitted', { username, email, password, confirmPassword });
    };

    return(
        <>
            <div
                className="signup-page-container"
                style={{
                    background: `url(${bg}) center`,
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat'
                }}>
                <div>
                     <form className="signup-page-form-block" onSubmit={handleSubmit}>
                        <div className="signup-page-header-frame">
                            <div className="signup-page-title">Create account</div>
                        </div>
                        <div className="signup-page-input-frame">
                            <div className="signup-page-label-frame">
                                <label htmlFor="username" className="signup-page-username-label">Username</label>
                            </div>
                            <div className="signup-page-input-field">
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    className="signup-page-input-placeholder"   
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    autoComplete="username"
                                    required
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        outline: "none",
                                        color: "#fff",
                                        width: "100%",
                                        fontFamily: "inherit",
                                        fontSize: "14px",
                                        fontWeight: 500,
                                    }}
                                />
                            </div>
                        </div>
                        <div className="signup-page-input-frame">
                            <div className="signup-page-label-frame">
                                <label htmlFor="email" className="signup-page-email-label">Email</label>
                            </div>
                            <div className="signup-page-input-field">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    className="signup-page-input-placeholder"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        outline: "none",
                                        color: "#fff",
                                        width: "100%",
                                        fontFamily: "inherit",
                                        fontSize: "14px",
                                        fontWeight: 500,
                                    }}
                                />
                            </div>
                        </div>
                        <div className="signup-page-input-frame">
                            <div className="signup-page-label-frame">
                                <label htmlFor="password" className="signup-page-password-label">Password</label>
                            </div>
                            <div className="signup-page-input-field">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    className="signup-page-input-placeholder"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="new-password"
                                    required
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        outline: "none",
                                        color: "#fff",
                                        width: "100%",
                                        fontFamily: "inherit",
                                        fontSize: "14px",
                                        fontWeight: 500,
                                    }}
                                />
                            </div>
                        </div>
                        <div className="signup-page-input-frame">
                            <div className="signup-page-label-frame">
                                <label htmlFor="confirmPassword" className="signup-page-confirm-password-label">Confirm Password</label>
                            </div>
                            <div className="signup-page-input-field">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    className="signup-page-input-placeholder"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    autoComplete="new-password"
                                    required
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        outline: "none",
                                        color: "#fff",
                                        width: "100%",
                                        fontFamily: "inherit",
                                        fontSize: "14px",
                                        fontWeight: 500,
                                    }}
                                />
                            </div>
                        </div>
                        <div className="signup-page-footer-frame">
                        <div className="signup-page-login-link">
                            <span>
                                <span className="signup-page-login-text">
                                    Already have an account?
                                </span>
                                <Link to="/login" className="signup-page-login-link-text">Login</Link>
                            </span>
                        </div>
                        </div>
                    
                        <button type="submit" className="signup-page-submit-button">
                            <div className="signup-page-button-text">Create account</div>
                        </button>
                    </form>
                </div>
                </div>
        </>
    )
}