import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api.js';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    department: ''
  });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const departments = [
    'Information Technology',
    'Software Engineering',
    'MCA',
    'Computer Science',
    'Data Science'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    console.log('Submitting registration:', formData);

    try {
      const response = await authService.register(formData);
      console.log('Registration response:', response.data);

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      const role = response.data.user.role;
      if (role === 'student') navigate('/student/dashboard');
      else if (role === 'officer') navigate('/officer/dashboard');
      else if (role === 'admin') navigate('/admin/dashboard');
    } catch (err) {
      console.error('Registration error:', err);
      console.error('Error response:', err.response);
      setError(err.response?.data?.message || err.message || 'Registration failed. Please check if backend is running.');
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .login-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #F8FAFC;
          font-family: 'Inter', sans-serif;
          position: relative;
          padding: 40px 20px;
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(0px);
          opacity: 0.18;
          animation: floatBlob 8s ease-in-out infinite;
        }
        .blob-1 {
          width: 220px; height: 220px;
          background: radial-gradient(circle, #42A5F5, #1976D2);
          top: 8%; left: 5%;
          border-radius: 60% 40% 70% 30% / 50% 60% 40% 50%;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 160px; height: 160px;
          background: radial-gradient(circle, #64B5F6, #F8FAFC);
          top: 45%; left: 2%;
          border-radius: 70% 30% 50% 50% / 40% 60% 40% 60%;
          animation-delay: 2s;
        }
        .blob-3 {
          width: 280px; height: 280px;
          background: radial-gradient(circle, #1976D2, #0D47A1);
          top: -5%; right: 8%;
          border-radius: 40% 60% 30% 70% / 60% 40% 60% 40%;
          animation-delay: 1s;
        }
        .blob-4 {
          width: 180px; height: 180px;
          background: radial-gradient(circle, #42A5F5, #F8FAFC);
          bottom: 10%; right: 5%;
          border-radius: 55% 45% 65% 35% / 45% 55% 45% 55%;
          animation-delay: 3s;
        }
        .blob-5 {
          width: 120px; height: 120px;
          background: radial-gradient(circle, #64B5F6, #1E88E5);
          bottom: 30%; left: 15%;
          border-radius: 50% 50% 40% 60% / 60% 40% 60% 40%;
          animation-delay: 1.5s;
        }
        .blob-6 {
          width: 200px; height: 200px;
          background: radial-gradient(circle, #1976D2, #0D47A1);
          top: 60%; right: 12%;
          border-radius: 65% 35% 45% 55% / 35% 65% 35% 65%;
          animation-delay: 4s;
        }
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-18px) rotate(8deg); }
          66% { transform: translateY(10px) rotate(-5deg); }
        }

        .deco-shape {
          position: absolute;
          opacity: 0.22;
        }

        /* 3D Liquid Glass card */
        .glass-card {
          position: relative;
          z-index: 10;
          background: '#FFFFFF';
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: '1px solid #E2E8F0';
          border-top: 1px solid rgba(255, 255, 255, 0.5);
          border-left: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 24px;
          padding: 40px 36px 36px;
          width: 100%;
          max-width: 480px;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
          animation: cardIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .glass-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(32px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .login-title {
          font-size: 26px;
          font-weight: 700;
          color: #0F172A;
          margin-bottom: 22px;
        }

        .error-box {
          background: rgba(239,68,68,0.18);
          border: 1px solid rgba(239,68,68,0.4);
          color: #fca5a5;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13px;
          margin-bottom: 16px;
        }

        .field-group {
          margin-bottom: 16px;
        }
        .field-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255,255,255,0.85);
          margin-bottom: 7px;
        }
        .field-input-wrap {
          position: relative;
        }
        .field-input {
          width: 100%;
          padding: 11px 16px;
          background: #FFFFFF;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: '1px solid #CBD5E1';
          border-top: 1.5px solid rgba(255,255,255,0.6);
          border-left: 1.5px solid rgba(255,255,255,0.6);
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #0F172A;
          outline: none;
          transition: all 0.3s ease;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
        }
        .field-input::placeholder { color: #9ab0cc; }
        .field-input:focus, .field-input:hover {
          background: rgba(255,255,255,0.95);
          border-color: #ffffff;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.05), 0 0 15px rgba(255,255,255,0.3);
          transform: translateY(-2px);
        }
        .pw-toggle {
          position: absolute;
          right: 12px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          color: #7a9cc0; padding: 2px; display: flex;
          transition: color 0.2s;
        }
        .pw-toggle:hover { color: #F8FAFC; }

        .signin-btn {
          width: 100%;
          margin-top: 20px;
          padding: 13px;
          background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
          color: #0F172A;
          border: '1px solid #E2E8F0';
          border-top: 1px solid rgba(255,255,255,0.4);
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          letter-spacing: 0.3px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }
        .signin-btn:hover {
          background: linear-gradient(135deg, #42A5F5, #F8FAFC);
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(13,45,107,0.5), inset 0 0 15px rgba(255,255,255,0.2);
        }
        .signin-btn:active { transform: translateY(0); }

        .register-row {
          text-align: center;
          margin-top: 20px;
          font-size: 12.5px;
          color: rgba(255,255,255,0.65);
        }
        .register-row a {
          color: #0F172A;
          font-weight: 600;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.4);
          transition: border-color 0.2s;
        }
        .register-row a:hover { border-color: #0F172A; }
      `}</style>

      <div className="login-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
        <div className="blob blob-5" />
        <div className="blob blob-6" />

        <svg className="deco-shape" style={{top:'12%',right:'18%',width:90}} viewBox="0 0 90 40" fill="none">
          <path d="M5 20 Q20 5 35 20 Q50 35 65 20 Q80 5 90 20" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
        </svg>
        <svg className="deco-shape" style={{bottom:'18%',left:'10%',width:70}} viewBox="0 0 70 30" fill="none">
          <path d="M5 15 Q17 3 27 15 Q37 27 50 15 Q63 3 70 15" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
        </svg>

        <div className="glass-card">
          <div className="login-title">Register</div>

          {error && <div className="error-box">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label className="field-label">Name</label>
              <input
                type="text"
                className="field-input"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label">Email</label>
              <input
                type="email"
                className="field-input"
                placeholder="username@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label">Password</label>
              <div className="field-input-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="field-input"
                  placeholder="Password"
                  style={{ paddingRight: 40 }}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="pw-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Role</label>
              <select
                className="field-input"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="student">Student</option>
                <option value="officer">Officer</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {formData.role === 'student' && (
              <div className="field-group">
                <label className="field-label">Department</label>
                <select
                  className="field-input"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            )}

            <button type="submit" className="signin-btn">Register</button>
          </form>

          <div className="register-row">
            Already have an account?..  {'  '}
            <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
