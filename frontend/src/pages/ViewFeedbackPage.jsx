import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { feedbackService } from '../services/api.js';
import { pageStyles, BackgroundBlobs } from '../components/SharedStyles.jsx';

function ViewFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  useEffect(() => {
    applyFilter();
  }, [filter, feedbacks]);

  const fetchFeedbacks = async () => {
    try {
      const response = await feedbackService.getAll();
      setFeedbacks(response.data);
      setFilteredFeedbacks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
      setLoading(false);
    }
  };

  const applyFilter = () => {
    if (filter === 'all') {
      setFilteredFeedbacks(feedbacks);
    } else {
      const rating = parseInt(filter);
      setFilteredFeedbacks(feedbacks.filter(f => f.rating === rating));
    }
  };

  const getAverageRating = () => {
    if (feedbacks.length === 0) return 0;
    const sum = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    return (sum / feedbacks.length).toFixed(1);
  };

  const getRatingCount = (rating) => {
    return feedbacks.filter(f => f.rating === rating).length;
  };

  return (
    <>
      <style>{pageStyles}</style>
      <div className="app-root">
        <BackgroundBlobs />
        <Navbar />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0F172A' }}>All Feedback</h1>
            <button
              onClick={() => navigate(-1)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: '#0F172A',
                padding: '12px 24px',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              ← Back
            </button>
          </div>

          <div className="glass-card" style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0F172A', marginBottom: '20px' }}>Feedback Statistics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>Total Feedback</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#42A5F5' }}>{feedbacks.length}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>Average Rating</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#FCD34D' }}>
                  {getAverageRating()} ⭐
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>5 Star</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#34D399' }}>{getRatingCount(5)}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>4 Star</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#A78BFA' }}>{getRatingCount(4)}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>3 Star</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#60A5FA' }}>{getRatingCount(3)}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>2 Star</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#FBBF24' }}>{getRatingCount(2)}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>1 Star</p>
                <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#EF4444' }}>{getRatingCount(1)}</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {['all', '5', '4', '3', '2', '1'].map(f => (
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
                {f === 'all' ? 'All Ratings' : `${f} Star`}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '48px' }}>
              <p style={{ color: '#475569' }}>Loading feedback...</p>
            </div>
          ) : filteredFeedbacks.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '48px' }}>
              <p style={{ color: '#475569' }}>No feedback found</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
              {filteredFeedbacks.map((feedback) => (
                <div key={feedback._id} className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#0F172A', marginBottom: '4px' }}>
                        {feedback.complaintId?.complaintId || 'N/A'}
                      </h3>
                      <p style={{ fontSize: '14px', color: '#475569' }}>
                        {feedback.studentId?.name || 'Anonymous'}
                      </p>
                      <p style={{ fontSize: '13px', color: '#475569' }}>
                        {feedback.studentId?.department || 'N/A'}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ color: '#FCD34D', fontSize: '20px', marginBottom: '4px' }}>
                        {'⭐'.repeat(feedback.rating)}
                      </div>
                      <p style={{ fontSize: '12px', color: '#475569' }}>
                        {new Date(feedback.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', marginTop: '12px' }}>
                    <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6' }}>
                      {feedback.comment}
                    </p>
                  </div>

                  {feedback.complaintId?.tag && (
                    <div style={{ marginTop: '12px' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        background: 'rgba(66,165,245,0.2)',
                        color: '#42A5F5'
                      }}>
                        {feedback.complaintId.tag}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <Footer />
      </div>
    </>
  );
}

export default ViewFeedbackPage;
