import "../styles/SignUpPage.css";
import bg from "../assets/bg.jpg";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../services/api";

export default function SignUpPage(){
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setIsLoading(true);
            setError("");
            
            await authService.register({
                firstName,
                lastName: lastName || "", // Make lastName optional
                email,
                password,
            });
            
            // Redirect to login page after successful registration
            navigate('/login', { state: { message: 'Registration successful! Please log in.' } });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Registration failed');
        } finally {
            setIsLoading(false);
        }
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
                                <label htmlFor="firstName" className="signup-page-username-label">First Name</label>
                            </div>
                            <div className="signup-page-input-field">
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    className="signup-page-input-placeholder"   
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    autoComplete="given-name"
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
                                <label htmlFor="lastName" className="signup-page-username-label">Last Name (Optional)</label>
                            </div>
                            <div className="signup-page-input-field">
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    className="signup-page-input-placeholder"   
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    autoComplete="family-name"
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
                        
                        {error && (
                            <div className="error-message" style={{ color: 'red', margin: '10px 0', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}
                        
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
                    
                        <button 
                            type="submit" 
                            className="signup-page-submit-button"
                            disabled={isLoading}
                        >
                            <div className="signup-page-button-text">
                                {isLoading ? 'Creating account...' : 'Create account'}
                            </div>
                        </button>
                    </form>
                </div>
                </div>
        </>
    )
}