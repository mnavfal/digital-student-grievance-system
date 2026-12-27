export const pageStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .app-root {
    min-height: 100vh;
    background: #F8FAFC;
    font-family: 'Inter', sans-serif;
    position: relative;
    padding-bottom: 40px;
  }

  .blob {
    position: fixed;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.08;
    animation: floatBlob 12s ease-in-out infinite;
    pointer-events: none;
  }
  .blob-1 {
    width: 400px; height: 400px;
    background: radial-gradient(circle, #2563EB, #1E40AF);
    top: 10%; left: 5%;
    animation-delay: 0s;
  }
  .blob-2 {
    width: 350px; height: 350px;
    background: radial-gradient(circle, #7C3AED, #5B21B6);
    top: 50%; left: 3%;
    animation-delay: 2s;
  }
  .blob-3 {
    width: 450px; height: 450px;
    background: radial-gradient(circle, #38BDF8, #0EA5E9);
    top: -5%; right: 10%;
    animation-delay: 1s;
  }
  .blob-4 {
    width: 380px; height: 380px;
    background: radial-gradient(circle, #2563EB, #7C3AED);
    bottom: 15%; right: 8%;
    animation-delay: 3s;
  }
  @keyframes floatBlob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(30px, -30px) scale(1.05); }
    66% { transform: translate(-20px, 20px) scale(0.95); }
  }

  .glass-card {
    background: #FFFFFF;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid #E2E8F0;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease-in-out;
  }

  .glass-btn {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
    color: #FFFFFF;
    padding: 12px 24px;
    border-radius: 8px;
    border: none;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  }
  .glass-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
    background: linear-gradient(135deg, #1D4ED8 0%, #1E3A8A 100%);
  }

  .glass-input {
    width: 100%;
    padding: 12px 16px;
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 8px;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    color: #0F172A;
    outline: none;
    transition: all 0.2s ease-in-out;
  }
  .glass-input:focus {
    border-color: #2563EB;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    background: #FFFFFF;
  }
  .glass-input::placeholder {
    color: #475569;
  }
`;

export const BackgroundBlobs = () => (
  <>
    <div className="blob blob-1" />
    <div className="blob blob-2" />
    <div className="blob blob-3" />
    <div className="blob blob-4" />
  </>
);
