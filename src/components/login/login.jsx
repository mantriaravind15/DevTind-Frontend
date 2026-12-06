
import { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { Code2, Mail, Lock } from "lucide-react";
import "./login.css";

const Login = () => {
  
  const [emailId, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  

  const navigate = useNavigate();

  if (Cookies.get("jwt_token") !== undefined) {
        return <Navigate to="/feed" replace />
  }

  const onChangeUsername = (event) => {
    setUserName(event.target.value);
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitSuccess = (token) => {
    Cookies.set("jwt_token", token, { expires: 30 });
    navigate("/feed", { replace: true });
  };

  const onSubmitForm = async (event) => {
    event.preventDefault();

    setErrorMsg("");
    setLoading(true);

    try {
      const userDetails = {
        emailId,
        password,
      };

      const response = await fetch("https://jobbybackend-1.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userDetails),
      });

      const data = await response.json();

      if (response.ok) {
        if (!data.token) {
          throw new Error("Authentication token missing");
        }

        onSubmitSuccess(data.token);
      } else {
        setErrorMsg(data.error_msg || "Invalid email or password");
      }
    } catch (error) {
      setErrorMsg(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if(Cookies.get("jwt_token")!==undefined){
    return Navigate("/feed")
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-header">
          <div className="login-icon">
            <Code2 size={30} />
          </div>

          <h1>Welcome Back!</h1>
          <p>Login to continue your DevTinder journey</p>
        </div>

        <form onSubmit={onSubmitForm}>

          <div className="input-group">
            <label htmlFor="emailId">Email Address</label>
            <div className="login-input-wrapper">
              <Mail size={19} />
              <input
                required
                type="email"
                id="emailId"
                placeholder="Enter your email"
                value={emailId}
                onChange={onChangeUsername}
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="login-input-wrapper">
              <Lock size={19} />
              <input
                required
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={onChangePassword}
              />
            </div>
          </div>

          {errorMsg && (
            <p className="error-message">{errorMsg}</p>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="login-footer">
          <p>Don't have an account?</p>
          <Link to="/signup" className="signup-link">
            Create an account
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
