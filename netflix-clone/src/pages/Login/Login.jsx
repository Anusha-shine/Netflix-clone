import React, { useState } from 'react'
import './Login.css';
import logo from '../../assets/logo.png'
import eye_icon from '../../assets/eye_icon.svg';
import eye_off_icon from '../../assets/eye_off_icon.png'
import { useAuth } from '../../context/authContext'
import netflix_spinner from '../../assets/netflix_spinner.gif'

function Login() {
    const { login, signup } = useAuth();

    const [signState, setSignState] = useState("Sign In");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    // Helper to clear specific errors as the user types
    const clearError = (field) => {
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validate = () => {
        let tempErrors = {};
        if (!email) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            tempErrors.email = "Email is invalid";
        }

        if (!password) {
            tempErrors.password = "Password is required";
        } else if (password.length < 6) {
            tempErrors.password = "Password must be at least 6 characters";
        }

        if (signState === 'Sign Up' && !name) {
            tempErrors.name = "Name is required";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

const user_auth = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
        if (signState === 'Sign In') {
            await login(email, password);
        } else {
            await signup(name, email, password);
        }
    } catch (firebaseError) {
        // This replaces the toast notification you see in your screenshot
        let message = "An error occurred.";

        if (firebaseError.code === 'auth/email-already-in-use') {
            message = "This email is already in use. Please sign in instead.";
        } else if (firebaseError.code === 'auth/invalid-credential') {
            message = "Incorrect email or password.";
        }

        setErrors({ firebase: message });
    }
    setLoading(false);
}

    return (
        loading ? (
            <div className="login-spinner">
                <img src={netflix_spinner} alt="Loading..." />
            </div>
        ) : (
            <div className="login">
                <img src={logo} className="login-logo" alt="Logo" />
                <div className="login-form">
                    <h1>{signState}</h1>
                    {errors.firebase && (
        <div className="firebase-error-box">
            <p>{errors.firebase}</p>
        </div>
    )}
                    <form onSubmit={user_auth} noValidate>
                        {signState === "Sign Up" && (
                            <div className="input-group">
                                <input 
                                    value={name}
                                    onChange={(e) => { 
                                        setName(e.target.value); 
                                        clearError('name'); 
                                    }} 
                                    type="text"
                                    placeholder="Your Name" 
                                />
                                {errors.name && <p className="error-text">{errors.name}</p>}
                            </div>
                        )}

                        <div className="input-group">
                            <input 
                                type="email" 
                                autoComplete="new-password"
                                value={email}
                                onChange={(e) => { 
                                    setEmail(e.target.value); 
                                    clearError('email'); 
                                }}
                                placeholder="Email" 
                            />
                            {errors.email && <p className="error-text">{errors.email}</p>}
                        </div>

                        <div className="input-group">
                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => { 
                                        setPassword(e.target.value); 
                                        clearError('password'); 
                                    }}
                                    placeholder="Password"
                                />
                                <img
                                    src={showPassword ? eye_off_icon : eye_icon}
                                    onClick={() => setShowPassword(!showPassword)}
                                    alt="toggle visibility"
                                    className="password-toggle-icon"
                                />
                            </div>
                            {errors.password && <p className="error-text">{errors.password}</p>}
                        </div>
                        {errors.firebase && <p className="firebase-error">{errors.firebase}</p>}
                        <button type="submit">{signState}</button>
                        
                        <div className="form-help">
                            <div className="remember">
                                <input type="checkbox" id="remember" />
                                <label htmlFor="remember">Remember Me</label>
                            </div>
                            <p>Need Help?</p>
                        </div>
                    </form>
                    
                    <div className="form-switch">
                        {signState === "Sign In" ? (
                            <p>New to Netflix? <span onClick={() => { setSignState("Sign Up"); setErrors({}); }}>Sign Up Now</span></p>
                        ) : (
                            <p>Already have account? <span onClick={() => { setSignState("Sign In"); setErrors({}); }}>Sign In Now</span></p>
                        )}
                    </div>
                </div>
            </div>
        )
    );
}

export default Login;