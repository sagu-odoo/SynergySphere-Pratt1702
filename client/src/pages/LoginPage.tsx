import "../styles/LoginPage.css";
import bg from "../assets/bg.jpg";
import {useState} from "react";
import { Link } from "react-router-dom";
import { authService } from "../services/api";


export default function LoginPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");
    
        try {
            const { user, token } = await authService.login({ email, password });
            console.log("Login Success:", user, "Token:", token);
    
            // Store JWT for authenticated requests
            localStorage.setItem("token", token);
    
            // Redirect user to dashboard or home page
            // navigate("/dashboard"); // if using react-router
        } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed");
        } finally {
            setIsLoading(false);
        }
    };
    

    return (
        <div className="login-page-container"
            style={{
                background: `url(${bg}) center`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
            <div>
                    <form className="login-page-form-block" onSubmit={handleSubmit}>
                        <div className="login-page-header-frame">
                            <div className="login-page-title">Login</div>
                        </div>
                        
                        {error && (
                            <div className="error-message" style={{ color: 'red', margin: '10px 0', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}
                        <div className="login-page-input-frame">
                        <div className="login-page-label-frame">
                            <label htmlFor="email" className="login-page-email-label">Email</label>
                        </div>
                        <div className="login-page-input-field">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="login-page-input-placeholder"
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
                    <div className="login-page-input-frame">
                        <div className="login-page-label-frame">
                            <label htmlFor="password" className="login-page-password-label">Password</label>
                        </div>
                        <div className="login-page-input-field">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className="login-page-input-placeholder"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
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
                    <button 
                        type="submit" 
                        className="login-page-submit-button"
                        disabled={isLoading}
                    >
                        <div className="login-page-button-text">
                            {isLoading ? 'Logging in...' : 'Login'}
                        </div>
                    </button>
                    <div className="login-page-footer-frame">
                        <div className="login-page-signup-link">
                            <span>
                                <span className="login-page-signup-text">
                                    Don't have an account?
                                </span>
                                <Link to="/signup" className="login-page-signup-link-text">
                                    Create Account
                                </Link>
                            </span>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}