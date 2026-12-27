import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { complaintService } from '../services/api.js';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await complaintService.getAnalytics();
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const COLORS = ['#A78BFA', '#F472B6', '#FB923C', '#34D399', '#60A5FA', '#FBBF24'];
  const formatData = (data) => data.map(item => ({ name: item._id || 'Unknown', value: item.count }));

  if (!analytics) return <div>Loading...</div>;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        .analytics-root {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Inter', sans-serif;
          position: relative;
          padding-bottom: 40px;
        }

        .particle {
          position: fixed;
          width: 3px;
          height: 3px;
          background: white;
          border-radius: 50%;
          opacity: 0.4;
          animation: float 6s infinite ease-in-out;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        .neo-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 2px solid rgba(255, 255, 255, 0.18);
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .neo-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        }

        .stat-badge {
          background: '#FFFFFF';
          border: '1px solid #E2E8F0';
          border-radius: 16px;
          padding: 24px;
          text-align: center;
        }
      `}</style>

      <div className="analytics-root">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`
          }} />
        ))}

        <Navbar />

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px', position: 'relative', zIndex: 10 }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h1 style={{ fontSize: '48px', fontWeight: '800', color: '#0F172A', marginBottom: '12px', textShadow: '0 2px 20px rgba(0,0,0,0.2)' }}>
              Analytics Dashboard
            </h1>
            <p style={{ fontSize: '18px', color: '#475569' }}>Comprehensive insights and data visualization</p>
          </div>

          <div className="stat-badge" style={{ marginBottom: '40px' }}>
            <p style={{ fontSize: '16px', color: '#475569', marginBottom: '8px', fontWeight: '500' }}>Total Complaints</p>
            <p style={{ fontSize: '56px', fontWeight: '800', color: '#0F172A' }}>{analytics.totalComplaints}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
            <div className="neo-card">
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', marginBottom: '24px', textAlign: 'center' }}>
                By Status
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={formatData(analytics.complaintsByStatus)} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                    {formatData(analytics.complaintsByStatus).map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#0F172A' }} />
                  <Legend wrapperStyle={{ color: '#0F172A' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="neo-card">
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', marginBottom: '24px', textAlign: 'center' }}>
                By Category
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={formatData(analytics.complaintsByTag)} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                    {formatData(analytics.complaintsByTag).map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#0F172A' }} />
                  <Legend wrapperStyle={{ color: '#0F172A' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="neo-card">
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', marginBottom: '24px', textAlign: 'center' }}>
                By Department
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={formatData(analytics.complaintsByDepartment)} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                    {formatData(analytics.complaintsByDepartment).map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#0F172A' }} />
                  <Legend wrapperStyle={{ color: '#0F172A' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="neo-card">
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', marginBottom: '24px', textAlign: 'center' }}>
                By Priority
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={formatData(analytics.complaintsByPriority)} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                    {formatData(analytics.complaintsByPriority).map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#0F172A' }} />
                  <Legend wrapperStyle={{ color: '#0F172A' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default AnalyticsPage;
