import { useState } from "react";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";
import { toast } from "react-toastify";
import "./Auth.css";

function Auth() {
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const { login, signup} = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [forgotData, setForgotData] = useState({
    email: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleForgotChange = (e) => {
    setForgotData({ ...forgotData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(isLogin){
      if(!formData.email || !formData.password){
        toast.error("invalid Emial / Password")
        return
      }
      login(formData)
    }

    else {
      if(!formData.email ||
         !formData.password ||
         !formData.confirmPassword ||
         !formData.fullName ||
         !formData.phone){
        toast.error("all data required")
        return
      }


      if(formData.password !== formData.confirmPassword){
        toast.error("Password Mismatch")
        return
      }
      signup(formData)
    }

  };

  const handleForgotSubmit = (e = null) => {
    // e.preventDefault();

    toast.info("Password reset is currently unavailable. Please contact the admin");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isLogin ? "Welcome Back 👋" : "Create Account 🚀"}</h2>

        <div className="toggle-container">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                required
                onChange={handleChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                required
                onChange={handleChange}
              />
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              required
              onChange={handleChange}
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁
            </button>
          </div>

          {!isLogin && (
            <div className="password-field">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                👁
              </button>
            </div>
          )}

          {isLogin && (
            <div className="forgot-password">
              <span onClick={() => handleForgotSubmit()}>
                Forgot Password?
              </span>
            </div>
          )}

          <button type="submit" className="submit-btn">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Reset Password</h3>

            <form onSubmit={handleForgotSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                onChange={handleForgotChange}
              />

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="newPassword"
                  placeholder="New Password"
                  required
                  onChange={handleForgotChange}
                />
              </div>

              <div className="password-field">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmNewPassword"
                  placeholder="Confirm New Password"
                  required
                  onChange={handleForgotChange}
                />
              </div>

              <div className="modal-buttons">
                <button type="submit" className="submit-btn">
                  Submit
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForgotModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Auth;