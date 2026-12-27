import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { complaintService } from '../services/api.js';
import { pageStyles, BackgroundBlobs } from '../components/SharedStyles.jsx';

function OfficerDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });
  const [resolvingId, setResolvingId] = useState(null);
  const [resolutionData, setResolutionData] = useState({ remarks: '', image: null });
  const [feedbacks, setFeedbacks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const [response, feedbackRes] = await Promise.all([
        complaintService.getAssignedComplaints(),
        complaintService.getAllFeedbacks().catch(() => ({ data: [] }))
      ]);
      setComplaints(response.data);

      const total = response.data.length;
      const pending = response.data.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
      const resolved = response.data.filter(c => c.status === 'Resolved').length;
      setStats({ total, pending, resolved });
      setFeedbacks(feedbackRes.data.slice(0, 5) || []);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      if (status === 'Resolved') {
        setResolvingId(id);
      } else {
        await complaintService.updateStatus(id, status);
        fetchComplaints();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleResolveSubmit = async (id) => {
    try {
      const formData = new FormData();
      formData.append('resolutionRemarks', resolutionData.remarks);
      if (resolutionData.image) {
        formData.append('resolutionImage', resolutionData.image);
      }

      await complaintService.resolveComplaint(id, formData);
      setResolvingId(null);
      setResolutionData({ remarks: '', image: null });
      fetchComplaints();
    } catch (error) {
      console.error('Error:', error);
      alert('Error resolving complaint');
    }
  };

  const filteredComplaints = statusFilter === 'All'
    ? complaints
    : complaints.filter(c => c.status === statusFilter);

  const statusButtons = [
    { label: 'All', count: complaints.length, color: '#2563EB' },
    { label: 'Submitted', count: complaints.filter(c => c.status === 'Submitted').length, color: '#8B5CF6' },
    { label: 'Under Review', count: complaints.filter(c => c.status === 'Under Review').length, color: '#F59E0B' },
    { label: 'In Progress', count: complaints.filter(c => c.status === 'In Progress').length, color: '#3B82F6' },
    { label: 'Resolved', count: complaints.filter(c => c.status === 'Resolved').length, color: '#10B981' },
    { label: 'Closed', count: complaints.filter(c => c.status === 'Closed').length, color: '#6B7280' }
  ];

  return (
    <>
      <style>{pageStyles}</style>
      <div className="app-root">
        <BackgroundBlobs />
        <Navbar />
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 20px', position: 'relative', zIndex: 10 }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#0F172A', marginBottom: '32px', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>Officer Dashboard</h1>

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
                <h3 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>Total Assigned</h3>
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
            <Link to="/officer/view-feedback" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
                padding: '24px',
                borderRadius: '16px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E2E8F0'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>⭐</div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#FFFFFF', marginBottom: '4px' }}>View All Feedback</h3>
                <p style={{ fontSize: '13px', color: '#475569' }}>See student feedback</p>
              </div>
            </Link>
          </div>

          <div style={{
            background: '#FFFFFF',
            padding: '28px',
            borderRadius: '16px',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0F172A', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>📋</span>
              Assigned Complaints
            </h2>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
              {statusButtons.map((btn) => (
                <button
                  key={btn.label}
                  onClick={() => setStatusFilter(btn.label)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: statusFilter === btn.label ? `2px solid ${btn.color}` : '2px solid #E2E8F0',
                    background: statusFilter === btn.label ? btn.color : '#FFFFFF',
                    color: statusFilter === btn.label ? '#FFFFFF' : '#475569',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseOver={(e) => {
                    if (statusFilter !== btn.label) {
                      e.target.style.background = '#F1F5F9';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (statusFilter !== btn.label) {
                      e.target.style.background = '#FFFFFF';
                    }
                  }}
                >
                  {btn.label}
                  <span style={{
                    background: statusFilter === btn.label ? 'rgba(255,255,255,0.3)' : '#E2E8F0',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '700'
                  }}>
                    {btn.count}
                  </span>
                </button>
              ))}
            </div>

            {filteredComplaints.length === 0 ? (
              <p style={{ color: '#475569', textAlign: 'center', padding: '32px' }}>
                {statusFilter === 'All' ? 'No complaints assigned' : `No ${statusFilter.toLowerCase()} complaints`}
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {filteredComplaints.map((complaint) => (
                  <div key={complaint._id} style={{
                    background: '#FFFFFF',
                    padding: '24px',
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.2s ease-in-out'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0F172A', marginBottom: '8px' }}>{complaint.complaintId}</h3>
                        <p style={{ color: '#475569', fontSize: '15px', marginBottom: '4px' }}>
                          👤 {complaint.isAnonymous ? 'Anonymous' : complaint.studentId?.name} - {complaint.department}
                        </p>
                        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>🏷️ {complaint.tag}</p>
                        <p style={{ fontSize: '13px', color: '#475569' }}>
                          📅 Submitted: {new Date(complaint.createdAt).toLocaleString()}
                        </p>
                        {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
                          <p style={{ fontSize: '13px', color: '#475569' }}>
                            🔄 Last Updated: {new Date(complaint.updatedAt).toLocaleString()}
                          </p>
                        )}
                      </div>
                      <span style={{ color: '#EF4444', fontWeight: '700', fontSize: '15px', textShadow: '0 2px 8px rgba(239, 68, 68, 0.5)' }}>🔥 {complaint.priority}</span>
                    </div>

                    <p style={{ color: '#0F172A', marginBottom: '16px', lineHeight: '1.6', fontSize: '15px' }}>{complaint.description}</p>

                    {complaint.image && (
                      <img src={`http://localhost:5000/uploads/${complaint.image}`} alt="Complaint" style={{ width: '200px', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '16px', border: '2px solid rgba(255,255,255,0.2)' }} />
                    )}

                    {resolvingId === complaint._id ? (
                      <div style={{ background: 'rgba(139, 92, 246, 0.15)', padding: '20px', borderRadius: '12px', marginBottom: '16px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                        <h4 style={{ color: '#0F172A', marginBottom: '16px', fontSize: '16px', fontWeight: '700' }}>Resolve Complaint</h4>

                        <textarea
                          placeholder="Officer remarks about resolution..."
                          value={resolutionData.remarks}
                          onChange={(e) => setResolutionData({ ...resolutionData, remarks: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '12px',
                            marginBottom: '16px',
                            borderRadius: '8px',
                            border: '2px solid rgba(139, 92, 246, 0.3)',
                            background: 'rgba(255,255,255,0.1)',
                            color: '#0F172A',
                            fontSize: '14px',
                            fontFamily: 'inherit',
                            minHeight: '100px',
                            resize: 'vertical'
                          }}
                        />

                        <div style={{ marginBottom: '16px' }}>
                          <label style={{ color: '#0F172A', fontSize: '14px', display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                            Upload Resolution Proof Image
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setResolutionData({ ...resolutionData, image: e.target.files[0] })}
                            style={{
                              width: '100%',
                              padding: '12px',
                              borderRadius: '8px',
                              border: '2px solid rgba(139, 92, 246, 0.3)',
                              background: 'rgba(255,255,255,0.1)',
                              color: '#0F172A',
                              fontSize: '14px'
                            }}
                          />
                          {resolutionData.image && (
                            <p style={{ color: '#34D399', fontSize: '13px', marginTop: '8px', fontWeight: '600' }}>
                              ✓ {resolutionData.image.name}
                            </p>
                          )}
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                          <button
                            onClick={() => handleResolveSubmit(complaint._id)}
                            style={{
                              padding: '12px 24px',
                              borderRadius: '10px',
                              border: 'none',
                              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                              color: '#FFFFFF',
                              fontWeight: '700',
                              fontSize: '14px',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease-in-out',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}
                            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                          >
                            Confirm Resolution
                          </button>
                          <button
                            onClick={() => {
                              setResolvingId(null);
                              setResolutionData({ remarks: '', image: null });
                            }}
                            style={{
                              padding: '12px 24px',
                              borderRadius: '10px',
                              border: '2px solid rgba(255,255,255,0.3)',
                              background: 'transparent',
                              color: '#0F172A',
                              fontWeight: '700',
                              fontSize: '14px',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease-in-out'
                            }}
                            onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                            onMouseOut={(e) => e.target.style.background = 'transparent'}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <select
                        value={complaint.status}
                        onChange={(e) => handleStatusUpdate(complaint._id, e.target.value)}
                        style={{
                          maxWidth: '300px',
                          padding: '12px 16px',
                          borderRadius: '10px',
                          border: '2px solid rgba(59, 130, 246, 0.3)',
                          background: 'rgba(59, 130, 246, 0.2)',
                          color: '#0F172A',
                          fontSize: '14px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          outline: 'none'
                        }}
                      >
                        <option value={complaint.status} style={{ background: '#FFFFFF', color: '#0F172A' }}>{complaint.status}</option>
                        <option value="Submitted" style={{ background: '#FFFFFF', color: '#0F172A' }}>Submitted</option>
                        <option value="Under Review" style={{ background: '#FFFFFF', color: '#0F172A' }}>Under Review</option>
                        <option value="In Progress" style={{ background: '#FFFFFF', color: '#0F172A' }}>In Progress</option>
                        <option value="Resolved" style={{ background: '#FFFFFF', color: '#0F172A' }}>Resolved</option>
                        <option value="Closed" style={{ background: '#FFFFFF', color: '#0F172A' }}>Closed</option>
                      </select>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-card" style={{ marginTop: '32px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b', marginBottom: '20px' }}>Recent Feedback</h2>
            {feedbacks.length === 0 ? (
              <p style={{ color: '#475569', textAlign: 'center', padding: '32px' }}>No feedback yet</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {feedbacks.map((feedback) => (
                  <div key={feedback._id} style={{ background: '#ffffff', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div>
                        <h3 style={{ fontWeight: '600', fontSize: '14px', color: '#1e293b' }}>Complaint: {feedback.complaintId?.complaintId || 'N/A'}</h3>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>
                          Student: {feedback.studentId?.name || 'Anonymous'}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#FCD34D', fontSize: '16px' }}>
                          {'⭐'.repeat(feedback.rating)}
                        </div>
                        <p style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>
                          {new Date(feedback.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p style={{ fontSize: '14px', color: '#475569', marginTop: '8px' }}>
                      {feedback.comment}
                    </p>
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

export default OfficerDashboard;
