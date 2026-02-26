import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import "./register.css";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: ""
    });

    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState("");

    /* ✅ redirect if already logged in */
    useEffect(() => {
        if (localStorage.getItem("access_token")) {
            navigate("/home");
        }
    }, [navigate]);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validatePassword = password => {
        if (password.length < 8) return "Password must be at least 8 characters";
        if (!/[A-Z]/.test(password)) return "Must contain uppercase letter";
        if (!/[a-z]/.test(password)) return "Must contain lowercase letter";
        if (!/[0-9]/.test(password)) return "Must contain number";
        return null;
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setError("");

        const passError = validatePassword(form.password);
        if (passError) return setError(passError);

        if (form.password !== form.confirmPassword)
            return setError("Passwords do not match");

        try {
            await API.post("register/", form);

            alert("Registered Successfully 🎉");

            /* ✅ go to login after register */
            navigate("/login");

        } catch (err) {
            setError(
                err.response?.data?.username ||
                err.response?.data?.mobile ||
                "Registration Failed"
            );
        }
    };

    return (
        <div className="register-container">
            <div className="card">
                <h2>Join Talentvivid</h2>

                <p className="login-link">
                    Already have an account? <Link to="/login">Sign In</Link>
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="grid">

                        <div>
                            <label>Name *</label>
                            <input name="username" onChange={handleChange} />
                        </div>

                        <div>
                            <label>Phone Number *</label>
                            <input name="mobile" onChange={handleChange} />
                        </div>

                        <div>
                            <label>Email ID *</label>
                            <input name="email" onChange={handleChange} />
                        </div>

                        <div className="password-field">
                            <label>Password *</label>
                            <input
                                type={showPass ? "text" : "password"}
                                name="password"
                                onChange={handleChange}
                            />
                            <span className="eye" onClick={() => setShowPass(!showPass)}>
                                {showPass ? "🙈" : "👁"}
                            </span>
                        </div>

                        <div className="password-field full">
                            <label>Confirm Password *</label>
                            <input
                                type={showConfirm ? "text" : "password"}
                                name="confirmPassword"
                                onChange={handleChange}
                            />
                            <span className="eye" onClick={() => setShowConfirm(!showConfirm)}>
                                {showConfirm ? "🙈" : "👁"}
                            </span>
                        </div>

                    </div>

                    {error && <p className="error">{error}</p>}

                    <button className="btn" type="submit">Register Now</button>
                </form>
            </div>
        </div>
    );
}

export default Register;