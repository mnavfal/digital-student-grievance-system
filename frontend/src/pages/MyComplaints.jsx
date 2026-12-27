import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { complaintService } from '../services/api.js';
import { pageStyles, BackgroundBlobs } from '../components/SharedStyles.jsx';

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await complaintService.getMyComplaints();
      setComplaints(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const filteredComplaints = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

  return (
    <>
      <style>{pageStyles}</style>
      <div className="app-root">
        <BackgroundBlobs />
        <Navbar />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0F172A' }}>My Complaints</h1>
            <Link to="/student/submit-complaint" className="glass-btn" style={{ textDecoration: 'none' }}>
              New Complaint
            </Link>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {['all', 'Submitted', 'In Progress', 'Resolved'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '10px',
                  border: 'none',
                  background: filter === f ? '#2563EB' : '#F3F4F6',
                  color: filter === f ? '#FFFFFF' : '#374151',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#1D4ED8';
                  e.target.style.color = '#FFFFFF';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = filter === f ? '#2563EB' : '#F3F4F6';
                  e.target.style.color = filter === f ? '#FFFFFF' : '#374151';
                }}
              >
                {f === 'all' ? 'All' : f}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredComplaints.length === 0 ? (
              <div className="glass-card" style={{ textAlign: 'center', padding: '48px' }}>
                <p style={{ color: '#475569' }}>No complaints found</p>
              </div>
            ) : (
              filteredComplaints.map((complaint) => (
                <div key={complaint._id} className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0F172A' }}>{complaint.complaintId}</h3>
                      <p style={{ color: '#475569', fontSize: '14px' }}>{complaint.tag} - {complaint.department}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        background: 'rgba(66,165,245,0.2)',
                        color: '#0F172A',
                        display: 'inline-block'
                      }}>
                        {complaint.status}
                      </span>
                      <p style={{ color: '#EF4444', fontWeight: '600', fontSize: '14px', marginTop: '8px' }}>
                        {complaint.priority} Priority
                      </p>
                    </div>
                  </div>

                  <p style={{ color: '#475569', marginBottom: '16px' }}>{complaint.description}</p>

                  {complaint.image && (
                    <img
                      src={`http://localhost:5000/uploads/${complaint.image}`}
                      alt="Complaint"
                      style={{ width: '200px', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '16px' }}
                    />
                  )}

                  {complaint.status === 'Resolved' && complaint.resolutionImage && (
                    <div style={{ background: 'rgba(52,211,153,0.1)', padding: '16px', borderRadius: '10px', marginBottom: '16px', border: '1px solid rgba(52,211,153,0.3)' }}>
                      <h4 style={{ fontWeight: '600', color: '#34D399', marginBottom: '12px', fontSize: '14px' }}>Resolution Proof</h4>
                      <img
                        src={`http://localhost:5000/uploads/resolutions/${complaint.resolutionImage}`}
                        alt="Resolution Proof"
                        style={{ width: '280px', height: 'auto', borderRadius: '8px', marginBottom: '12px' }}
                      />
                      {complaint.resolutionRemarks && (
                        <p style={{ color: '#475569', fontSize: '14px', marginTop: '10px' }}>
                          <strong>Officer Remarks:</strong> {complaint.resolutionRemarks}
                        </p>
                      )}
                    </div>
                  )}

                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '10px', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                        <div>
                          <p style={{ color: '#475569', fontSize: '12px' }}>Submitted</p>
                          <p style={{ color: '#0F172A', fontWeight: '600', fontSize: '14px' }}>
                            {new Date(complaint.createdAt).toLocaleString()}
                          </p>
                        </div>
                        {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
                          <div>
                            <p style={{ color: '#475569', fontSize: '12px' }}>Last Updated</p>
                            <p style={{ color: '#42A5F5', fontWeight: '600', fontSize: '14px' }}>
                              {new Date(complaint.updatedAt).toLocaleString()}
                            </p>
                          </div>
                        )}
                        {complaint.resolvedAt && (
                          <div>
                            <p style={{ color: '#475569', fontSize: '12px' }}>Resolved</p>
                            <p style={{ color: '#34D399', fontWeight: '600', fontSize: '14px' }}>
                              {new Date(complaint.resolvedAt).toLocaleString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
                    <h4 style={{ fontWeight: '600', color: '#0F172A', marginBottom: '12px' }}>Timeline</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {complaint.timeline.map((event, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
                          <div style={{ width: '8px', height: '8px', background: '#42A5F5', borderRadius: '50%', marginRight: '12px' }}></div>
                          <span style={{ color: '#475569' }}>{event.action}</span>
                          <span style={{ color: '#475569', marginLeft: 'auto', fontSize: '12px' }}>
                            {new Date(event.timestamp).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {complaint.status === 'Resolved' && (
                    <Link
                      to={`/student/feedback/${complaint._id}`}
                      className="glass-btn"
                      style={{ marginTop: '16px', display: 'inline-block', textDecoration: 'none', background: '#10B981' }}
                    >
                      Provide Feedback
                    </Link>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default MyComplaints;
