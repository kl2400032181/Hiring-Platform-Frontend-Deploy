import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight, FiCheckCircle, FiShield, FiUser } from "react-icons/fi";
import { useAuth } from "../context/authState";

const roleOptions = [
  { value: "user", label: "User", icon: FiUser },
  { value: "admin", label: "Admin", icon: FiShield }
];

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, login, register } = useAuth();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const [role, setRole] = useState("user");
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  if (currentUser) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (mode === "register") {
      const result = register({
        role,
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      setIsError(!result.ok);
      setMessage(result.message);

      if (result.ok) {
        navigate(redirectTo, { replace: true });
      }

      return;
    }

    const result = login({
      role,
      email: formData.email,
      password: formData.password
    });

    setIsError(!result.ok);
    setMessage(result.message);

    if (result.ok) {
      navigate(redirectTo, { replace: true });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  return (
    <main className="auth-page">
      <div className="auth-shell container">
        <section className="auth-hero">
          <div className="auth-badge">ProConnect Secure Access</div>
          <h1>Login or create an account in seconds.</h1>
          <p>
            Choose User or Admin, then sign in if your account exists or create a new one smoothly.
          </p>

          <div className="auth-highlights">
            <div><FiCheckCircle /> Role-based access</div>
            <div><FiCheckCircle /> Quick account creation</div>
            <div><FiCheckCircle /> Secure local session</div>
          </div>

          <div className="demo-box">
            <h3>Demo Accounts</h3>
            <p>User: user@proconnect.com / user123</p>
            <p>Admin: admin@proconnect.com / admin123</p>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-card-top">
            <div>
              <span className="eyebrow">Welcome back</span>
              <h2>{mode === "login" ? "Sign in to continue" : "Create your account"}</h2>
            </div>

            <div className="mode-switch">
              <button className={mode === "login" ? "mode active" : "mode"} onClick={() => setMode("login")}>
                Login
              </button>
              <button className={mode === "register" ? "mode active" : "mode"} onClick={() => setMode("register")}>
                Sign Up
              </button>
            </div>
          </div>

          <div className="role-picker" aria-label="Select account type">
            {roleOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  className={role === option.value ? "role-chip active" : "role-chip"}
                  onClick={() => setRole(option.value)}
                  type="button"
                >
                  <Icon />
                  {option.label}
                </button>
              );
            })}
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === "register" && (
              <label>
                Full Name
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </label>
            )}

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </label>

            <button type="submit" className="auth-submit">
              {mode === "login" ? "Login Now" : "Create Account"}
              <FiArrowRight />
            </button>

            {message && <p className={isError ? "auth-message error" : "auth-message success"}>{message}</p>}

            {mode === "login" ? (
              <p className="auth-switch-note">
                No account yet?{' '}
                <button type="button" className="text-button" onClick={() => setMode("register")}>
                  Create one now
                </button>
              </p>
            ) : (
              <p className="auth-switch-note">
                Already have an account?{' '}
                <button type="button" className="text-button" onClick={() => setMode("login")}>
                  Login instead
                </button>
              </p>
            )}
          </form>
        </section>
      </div>
    </main>
  );
};

export default Auth;