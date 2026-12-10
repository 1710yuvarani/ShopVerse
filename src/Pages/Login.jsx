import { Link } from "react-router-dom";
import "../Styles/Auth.css";
import { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const savedUsers = localStorage.getItem("users");
        const users = savedUsers ? JSON.parse(savedUsers) : [];

        const findUser = users.find((user) => (
            user.email === formData.email
        ));

        if (!findUser) {
            alert("Email not registered");
            return;
        }

        const buffer = await crypto.subtle.digest(
            "SHA-256",
            new TextEncoder().encode(formData.password)
        );

        const passwordHash = Array.from(new Uint8Array(buffer))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        if (findUser.passwordHash !== passwordHash) {
            alert("Incorrect password");
            return;
        }

        const loggedInUser = {
            id: findUser.id,
            name: findUser.name,
            email: findUser.email
        };

        setUser(loggedInUser);

        localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

        alert("Login successful!");
        navigate("/");
    }
    return (
        <div className="auth-page">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Welcome Back</h2>
                <label>Email address</label> <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your Email" required />
                <label>Password</label> <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your Password" required />
                <button type="submit">Login</button>
                <p>Don't have an account? <Link to="/register">Register Link</Link></p>
            </form>
        </div>
    )
} export default Login;