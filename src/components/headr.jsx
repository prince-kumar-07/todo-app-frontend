import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./header.css";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Header() {
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef();
  const navigate = useNavigate();
  const { user, setUser } = useContext(AppContext);

 useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, [setUser]);

  function handleLogout(){
    setUser("")
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  // useEffect(() => {
  //   function handleClickOutside(event) {
  //     if (modalRef.current && !modalRef.current.contains(event.target)) {
  //       setShowModal(false);
  //     }
  //   }

  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  return (
    <header className="simple-header">
      <h1 className="header-title"
       onClick={() => navigate("/")}
       >
        Todo App
      </h1>

      {/* If user logged in */}
      {user ? (
        <div className="profile-section">
          <img
            src={user.profileImage || "https://via.placeholder.com/40"}
            alt="Profile"
            className="profile-icon"
            onClick={() => setShowModal(!showModal)}
          />

          {showModal && (
            <div className="profile-modal" ref={modalRef}>
              <button
               onClick={() => navigate("/profile")}
               >
                Profile
              </button>
              <button
               onClick={() => handleLogout()}
               >Logout</button>
            </div>
          )}
        </div>
      ) : (
        /* If user NOT logged in */
        <div className="auth-buttons">
          <button
            className="login-btn"
            onClick={() => navigate("/auth?mode=login")}
          >
            Login / Signup
          </button>
          {/* <button
            className="signup-btn"
            onClick={() => navigate("/auth?mode=signup")}
          >
            Signup
          </button> */}
        </div>
      )}
    </header>
  );
}

export default Header;