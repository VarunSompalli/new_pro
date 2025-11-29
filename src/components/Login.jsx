import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState({
    username: "",
    password: "",
    role: "user"
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Password rule checker
  const validatePasswordRules = (password) => {
    return {
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[^A-Za-z0-9]/.test(password),
      minLength: password.length >= 6
    };
  };

  const isPasswordValid = () => {
    const r = validatePasswordRules(user.password);
    return (
      r.hasUpper &&
      r.hasLower &&
      r.hasNumber &&
      r.hasSpecial &&
      r.minLength
    );
  };

  const validateForm = () => {
    const newErrors = {};
    const rules = validatePasswordRules(user.password);

    if (!user.username.trim()) {
      newErrors.username = "Username is required";
    }

    // Password validation for both admin and user
    if (!isPasswordValid()) {
      newErrors.password =
        "Password must contain: 1 uppercase, 1 lowercase, 1 number, 1 special character, minimum 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onLogin(user);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        {/* LEFT SIDE LOGIN */}
        <div className="login-card">
          <div className="login-header">
            <div className="logo">
              <span className="logo-icon">📚</span>
              <h1>EduVault</h1>
            </div>
            <h2>Welcome Back</h2>
            <p>Sign in to access educational resources</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">

            {/* USERNAME */}
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={user.username}
                onChange={(e) =>
                  setUser({ ...user, username: e.target.value })
                }
                className={errors.username ? "error" : ""}
              />
              {errors.username && (
                <span className="error-text">{errors.username}</span>
              )}
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={user.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                  className={errors.password ? "error" : ""}
                />

                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    color: "#666"
                  }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              {/* ALL RULES visible if password invalid */}
              {errors.password && (
                <div className="error-text" style={{ marginTop: "5px" }}>
                  <strong>Password must contain:</strong>
                  <ul style={{ marginTop: "5px", paddingLeft: "20px" }}>
                    <li>At least 1 uppercase letter (A–Z)</li>
                    <li>At least 1 lowercase letter (a–z)</li>
                    <li>At least 1 number (0–9)</li>
                    <li>At least 1 special character (!@#$%)</li>
                    <li>Minimum 6 characters</li>
                  </ul>
                </div>
              )}
            </div>

            {/* ROLE SELECTION */}
            <div className="form-group">
              <label>Login As</label>
              <select
                value={user.role}
                onChange={(e) =>
                  setUser({ ...user, role: e.target.value })
                }
              >
                <option value="user">👤 User</option>
                <option value="admin">👑 Admin</option>
              </select>
            </div>

            <button type="submit" className="login-btn">
              Sign In
            </button>
          </form>
        </div>

        {/* RIGHT SIDE GRAPHICS */}
        <div className="login-graphics">
          <div className="graphic-content">
            <h3>Unlock Knowledge</h3>
            <p>Access curated educational resources and grow with us.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
