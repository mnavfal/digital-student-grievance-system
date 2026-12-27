import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { complaintService } from '../services/api.js';
import { pageStyles, BackgroundBlobs } from '../components/SharedStyles.jsx';

function StudentDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ total: 0, resolved: 0, pending: 0 });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await complaintService.getMyComplaints();
      setComplaints(response.data);

      const total = response.data.length;
      const resolved = response.data.filter(c => c.status === 'Resolved').length;
      const pending = response.data.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
      setStats({ total, resolved, pending });
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Submitted': 'rgba(59, 130, 246, 0.2)',
      'Under Review': 'rgba(251, 191, 36, 0.2)',
      'In Progress': 'rgba(168, 85, 247, 0.2)',
      'Resolved': 'rgba(34, 197, 94, 0.2)',
      'Closed': 'rgba(156, 163, 175, 0.2)'
    };
    return colors[status] || 'rgba(156, 163, 175, 0.2)';
  };

  return (
    <>
      <style>{pageStyles}</style>
      <div className="app-root">
        <BackgroundBlobs />
        <Navbar />
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 20px', position: 'relative', zIndex: 10 }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#0F172A', marginBottom: '32px', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>Student Dashboard</h1>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
              padding: '24px',
              borderRadius: '16px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #E2E8F0',
              transition: 'all 0.2s ease-in-out'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>Total Complaints</h3>
                <span style={{ fontSize: '24px' }}>📊</span>
              </div>
              <p style={{ fontSize: '42px', fontWeight: 'bold', color: '#0F172A', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>{stats.total}</p>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              padding: '24px',
              borderRadius: '16px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #E2E8F0',
              transition: 'all 0.2s ease-in-out'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>Pending</h3>
                <span style={{ fontSize: '24px' }}>⏳</span>
              </div>
              <p style={{ fontSize: '42px', fontWeight: 'bold', color: '#0F172A', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>{stats.pending}</p>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              padding: '24px',
              borderRadius: '16px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #E2E8F0',
              transition: 'all 0.2s ease-in-out'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>Resolved</h3>
                <span style={{ fontSize: '24px' }}>✅</span>
              </div>
              <p style={{ fontSize: '42px', fontWeight: 'bold', color: '#0F172A', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>{stats.resolved}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
            <Link to="/student/submit-complaint" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
                color: '#FFFFFF',
                padding: '16px 32px',
                borderRadius: '12px',
                border: 'none',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: '20px' }}>➕</span>
                Submit New Complaint
              </button>
            </Link>
            <Link to="/student/my-complaints" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                color: '#FFFFFF',
                padding: '16px 32px',
                borderRadius: '12px',
                border: 'none',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: '20px' }}>📝</span>
                View All Complaints
              </button>
            </Link>
            <Link to="/student/view-feedback" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                color: '#FFFFFF',
                padding: '16px 32px',
                borderRadius: '12px',
                border: 'none',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: '20px' }}>⭐</span>
                View All Feedback
              </button>
            </Link>
          </div>

          <div style={{
            background: '#FFFFFF',
            padding: '28px',
            borderRadius: '16px',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0F172A', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>📢</span>
              Recent Complaints
            </h2>
            {complaints.length === 0 ? (
              <p style={{ color: '#475569', textAlign: 'center', padding: '32px' }}>No complaints yet</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {complaints.slice(0, 5).map((complaint) => (
                  <div key={complaint._id} style={{
                    background: '#FFFFFF',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.2s ease-in-out'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <h3 style={{ fontWeight: '700', fontSize: '18px', color: '#0F172A', marginBottom: '6px' }}>{complaint.complaintId}</h3>
                        <p style={{ fontSize: '14px', color: '#475569', marginBottom: '4px' }}>
                          🏷️ {complaint.tag}
                        </p>
                      </div>
                      <span style={{
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '13px',
                        fontWeight: '700',
                        background: getStatusColor(complaint.status),
                        color: '#0F172A',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                      }}>
                        {complaint.status}
                      </span>
                    </div>
                    <p style={{ color: '#475569', fontSize: '14px', marginBottom: '12px', lineHeight: '1.5' }}>
                      {complaint.description.substring(0, 100)}...
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#475569' }}>
                      <span>📅 {new Date(complaint.createdAt).toLocaleDateString()}</span>
                      <span style={{ color: '#EF4444', fontWeight: '700', fontSize: '13px' }}>🔥 {complaint.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default StudentDashboard;
