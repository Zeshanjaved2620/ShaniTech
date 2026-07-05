import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth, googleProvider } from "../firebase";



import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
const Login = () => {
    const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [showPassword, setShowPassword] =
  useState(false);

const [loading, setLoading] = useState(false);
    const handleMouseMove = (
  e: React.MouseEvent<HTMLDivElement>
) => {
  const rect = e.currentTarget.getBoundingClientRect();

  e.currentTarget.style.setProperty(
    "--x",
    `${e.clientX - rect.left}px`
  );

  e.currentTarget.style.setProperty(
    "--y",
    `${e.clientY - rect.top}px`
  );
};

const handleLogin = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  try {
    setLoading(true);

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    alert("Login Successful!");

    navigate("/");
  } catch (error: any) {
    switch (error.code) {
      case "auth/invalid-credential":
        alert("Incorrect email or password.");
        break;

      case "auth/user-not-found":
        alert("User not found.");
        break;

      case "auth/invalid-email":
        alert("Invalid email.");
        break;

      default:
        alert(error.message);
    }
  } finally {
    setLoading(false);
  }
};

const handleGoogleLogin = async () => {
  try {
    await signInWithPopup(
      auth,
      googleProvider
    );

    alert("Google Login Successful!");

    navigate("/");
  } catch (error: any) {
    alert(error.message);
  }
};
  return (
    
    <section className="auth-page">

      {/* LEFT */}

      <div className="auth-left">

        <div className="floating-circle c1"></div>
        <div className="floating-circle c2"></div>
        <div className="floating-circle c3"></div>

        <span className="hero-tag">
          ZESHAN TECH
        </span>

        <h1>
          Build.
          <br />
          Learn.
          <br />
          Innovate.
        </h1>

        <p>
          Welcome back! Continue exploring Artificial
          Intelligence, Web Development, Cybersecurity
          and emerging technologies.
        </p>

        <div className="hero-stats">

          <div>
            <h2>260+</h2>
            <span>Articles</span>
          </div>

          <div>
            <h2>48K</h2>
            <span>Readers</span>
          </div>

          <div>
            <h2>9</h2>
            <span>Categories</span>
          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="auth-right">

        <div
  className="auth-box"
  onMouseMove={handleMouseMove}
>

          <h1>Welcome Back</h1>

          <p>Login to continue</p>

          <form
  className="auth-form"
  onSubmit={handleLogin}
>

            <div className="input-group">
              <FiMail className="input-icon"/>
             <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
            </div>

           <div className="input-group">
  <FiLock className="input-icon" />

  <input
  type={showPassword ? "text" : "password"}
  placeholder="Password"
  value={password}
  onChange={(e) =>
    setPassword(e.target.value)
  }
  required
/>

  <span
    className="password-toggle"
    onClick={() =>
      setShowPassword(!showPassword)
    }
  >
    {showPassword ? <FiEyeOff /> : <FiEye />}
  </span>
</div>
          <div className="remember-row">
  <label className="remember-me">
    <input type="checkbox" />
    <span>Remember me</span>
  </label>

  <Link to="/forgot-password" className="forgot-link">
    Forgot Password?
  </Link>
</div>
            <button className="btn btn-primary auth-btn">
             {loading ? "Logging in..." : "Login"}
            </button>
            <div className="social-login">
                <div className="divider">
  <span>OR</span>
</div>

<div className="social-login">
 <button
  type="button"
  className="social-btn google-btn"
  onClick={handleGoogleLogin}
>
  <img
    src="https://www.svgrepo.com/show/475656/google-color.svg"
    alt="Google"
  />
  Continue with Google
</button>

  <button type="button" className="social-btn github-btn">
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
      alt="GitHub"
    />
    Continue with GitHub
  </button>
</div>

</div>

          </form>

          <p className="auth-footer">
            Don't have an account?

            <Link to="/signup">
              Sign Up
            </Link>

          </p>

        </div>

      </div>

    </section>
  );
};

export default Login;