import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

const Signup = () => {
   const navigate = useNavigate();
 const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);
const [showConfirm, setShowConfirm] = useState(false);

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

  const handleSignup = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  try {
    setLoading(true);

    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    alert("Account created successfully!");

    navigate("/login");
  } catch (error: any) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
};

const handleGoogleLogin = async () => {
  try {
    setLoading(true);

    await signInWithPopup(auth, googleProvider);

    alert("Google Signup Successful!");

    navigate("/");
  } catch (error: any) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="auth-page">

      {/* LEFT SIDE */}

      <div className="auth-left">

        <div className="floating-circle c1"></div>
        <div className="floating-circle c2"></div>
        <div className="floating-circle c3"></div>

        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>

        <span className="hero-tag">
          ZESHAN TECH
        </span>

        <h1>
          Join.
          <br />
          Create.
          <br />
          Inspire.
        </h1>

        <p>
          Create your free account and become part of the
          Zeshan Tech community. Discover premium articles
          on Artificial Intelligence, Web Development,
          Cybersecurity and the latest technology trends.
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

      {/* RIGHT SIDE */}

      <div className="auth-right">

        <div
          className="auth-box"
          onMouseMove={handleMouseMove}
        >

          <h1>Create Account</h1>

          <p>Join the Zeshan Tech community</p>

          <form
  className="auth-form"
  onSubmit={handleSignup}
>

            <div className="input-group">
              <FiUser className="input-icon" />
             <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  required
/>
            </div>

            <div className="input-group">
              <FiMail className="input-icon" />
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
  onChange={(e) => setPassword(e.target.value)}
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

           <div className="input-group">
  <FiLock className="input-icon" />

 <input
  type={showConfirm ? "text" : "password"}
  placeholder="Confirm Password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  required
/>

  <span
    className="password-toggle"
    onClick={() =>
      setShowConfirm(!showConfirm)
    }
  >
    {showConfirm ? <FiEyeOff /> : <FiEye />}
  </span>
</div>

            <button
              type="submit"
              className="btn btn-primary auth-btn"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>

           <div className="divider">
  <span>OR</span>
</div>

<div className="social-login" >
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

 

          </form>

          <p className="auth-footer">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>

      </div>

    </section>
  );
};

export default Signup;