import { Link, useNavigate } from "react-router-dom";
import "../Styles/Auth.css";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const savedUsers = localStorage.getItem("users");
    const users = savedUsers ? JSON.parse(savedUsers) : [];

    const emailVerify = users.some((user) => (
      user.email === formData.email
    ));

    if (emailVerify) {
      alert("Email already registered");
      return;
    }
    // password hasing
    const buffer = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(formData.password)
    );

    const passwordHash = Array.from(new Uint8Array(buffer))
      .map(byte => byte.toString(16).padStart(2, "0"))
      .join("");

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      passwordHash: passwordHash
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Registration successful!");
    navigate("/login");

  }

  return (
    <div className="auth-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <label>Full Name</label> <input type="text" value={formData.name} name="name" onChange={handleChange} placeholder="Enter your name" required />
        <label>Email</label> <input type="email" value={formData.email} name="email" onChange={handleChange} placeholder="Enter your Email" required />
        <label>Mobile Number</label> <input type="tel" value={formData.mobile} name="mobile" onChange={handleChange} placeholder="Enter your Number" required pattern="[0-9]{10}" />
        <label>Password</label> <input type="password" value={formData.password} name="password" onChange={handleChange} placeholder="Enter your password" required />
        <label>Confirm Password</label> <input type="password" value={formData.confirmPassword} name="confirmPassword" onChange={handleChange} placeholder="Enter your Confirm password" required />
        <button type="submit">Register</button>
        <p>Already have an account? <Link to="/login">Login</Link> </p>
      </form>
    </div>
  )

}
export default Register;