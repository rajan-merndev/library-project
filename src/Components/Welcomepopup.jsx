import React, { useEffect, useState } from "react";

const WelcomePopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // 🔹 form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setShowPopup(true);

    const timer = setTimeout(() => {
      setShowPopup(false);
      setShowForm(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ form valid check
  const isFormValid = name && email && phone;

  const handleRegister = () => {
    if (!isFormValid) return;

    alert("Registration Successful 🎉");
    setShowForm(false);
  };

  return (
    <>
      {/* ===== CSS ===== */}
      <style>{`
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(6px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }

        .popup {
          width: 320px;
          padding: 30px;
          border-radius: 16px;
          text-align: center;
          background: linear-gradient(135deg, #1e3c72, #2a5298);
          color: #fff;
          animation: zoomIn 0.6s ease;
        }

        .form-card {
          width: 340px;
          padding: 30px;
          border-radius: 18px;
          background: #fff;
          text-align: center;
          position: relative;
          animation: slideUp 0.6s ease;
        }

        .form-input {
          width: 100%;
          padding: 10px;
          margin: 8px 0;
          border-radius: 8px;
          border: 1px solid #ccc;
        }

        .submit-btn {
          margin-top: 15px;
          width: 100%;
          padding: 10px;
          border-radius: 20px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        /* ❌ disabled button */
        .submit-btn:disabled {
          background: #aaa;
          cursor: not-allowed;
        }

        /* ✅ active button */
        .submit-btn.active {
          background: linear-gradient(135deg, #1e3c72, #2a5298);
          color: #fff;
        }

        .close {
          position: absolute;
          top: 10px;
          right: 12px;
          cursor: pointer;
        }

        @keyframes zoomIn {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      {/* ===== Welcome Popup ===== */}
      {showPopup && (
        <div className="overlay">
          <div className="popup">
            <h2>📚 Welcome to Library Wallah</h2>
            <p>Read • Learn • Grow 🚀</p>
          </div>
        </div>
      )}

      {/* ===== Register Form ===== */}
      {showForm && (
        <div className="overlay">
          <div className="form-card">
            <h2>📖 Register Now</h2>

            <input
              className="form-input"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="form-input"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="form-input"
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <button
              className={`submit-btn ${isFormValid ? "active" : ""}`}
              disabled={!isFormValid}
              onClick={handleRegister}
            >
              Register
            </button>

            <span className="close" onClick={() => setShowForm(false)}>✖</span>
          </div>
        </div>
      )}
    </>
  );
};

export default WelcomePopup;
