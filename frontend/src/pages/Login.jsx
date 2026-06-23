import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [mode, setMode] = useState("login");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      if (mode === "login") {
        await login(username, password);
        navigate("/");
      } else {
        await register(
          firstName,
          lastName,
          username,
          password
        );

        setSuccess(
          "Account created successfully. Please log in."
        );

        setMode("login");

        setFirstName("");
        setLastName("");
        setUsername("");
        setPassword("");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong."
      );
    }
  };

  return (
    <div className="login-wrapper">
      <form
        className="login-card"
        onSubmit={handleSubmit}
      >
        <h1>🚜 Khata Book</h1>

        <p className="login-subtitle">
          {mode === "login"
            ? "Sign In"
            : "Create Account"}
        </p>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            {success}
          </div>
        )}

        {mode === "register" && (
          <>
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) =>
                setFirstName(
                  e.target.value
                )
              }
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) =>
                setLastName(
                  e.target.value
                )
              }
              required
            />
          </>
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          className="btn-primary"
        >
          {mode === "login"
            ? "Login"
            : "Create New Account"}
        </button>

        <p className="switch-mode">
          {mode === "login" ? (
            <>
              Don't have an account?{" "}
              <span
                onClick={() =>
                  setMode("register")
                }
              >
                Create New Account
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() =>
                  setMode("login")
                }
              >
                Login
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
}

