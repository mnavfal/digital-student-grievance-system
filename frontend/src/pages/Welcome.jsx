import React from 'react';
import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .welcome-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Inter', sans-serif;
          overflow: hidden;
          position: relative;
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
          animation: floatBlob 10s ease-in-out infinite;
        }
        .blob-1 {
          width: 400px; height: 400px;
          background: #f093fb;
          top: -10%; left: -5%;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 350px; height: 350px;
          background: #4facfe;
          bottom: -10%; right: -5%;
          animation-delay: 2s;
        }
        .blob-3 {
          width: 300px; height: 300px;
          background: #43e97b;
          top: 50%; left: 50%;
          animation-delay: 4s;
        }
        @keyframes floatBlob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        .welcome-container {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 700px;
          padding: 40px;
        }

        .welcome-title {
          font-size: 48px;
          font-weight: 800;
          color: white;
          margin-bottom: 16px;
          text-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }

        .welcome-subtitle {
          font-size: 20px;
          font-weight: 400;
          color: rgba(255,255,255,0.9);
          margin-bottom: 50px;
          line-height: 1.6;
        }

        .btn-group {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .welcome-btn {
          padding: 16px 40px;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          transition: all 0.3s;
          min-width: 160px;
        }

        .btn-login {
          background: white;
          color: #667eea;
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .btn-login:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.2);
        }

        .btn-register {
          background: rgba(255,255,255,0.2);
          color: white;
          border: 2px solid white;
          backdrop-filter: blur(10px);
        }
        .btn-register:hover {
          background: rgba(255,255,255,0.3);
          transform: translateY(-2px);
        }

        .credit-text {
          margin-top: 50px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          font-weight: 500;
        }
      `}</style>

      <div className="welcome-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="welcome-container">
          <h1 className="welcome-title">Digital Student Grievance System</h1>
          <p className="welcome-subtitle">
            A modern platform to submit, track, and resolve student complaints efficiently
          </p>

          <div className="btn-group">
            <button className="welcome-btn btn-login" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="welcome-btn btn-register" onClick={() => navigate('/register')}>
              Register
            </button>
          </div>

          <p className="credit-text">One Step Further Everyday</p>
        </div>
      </div>
    </>
  );
}

export default Welcome;
