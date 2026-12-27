import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { complaintService, tagService } from '../services/api.js';
import { pageStyles, BackgroundBlobs } from '../components/SharedStyles.jsx';

function SubmitComplaint() {
  const [formData, setFormData] = useState({
    department: '',
    tag: '',
    priority: 'Medium',
    description: '',
    isAnonymous: false
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const departments = ['Information Technology', 'Software Engineering', 'MCA', 'Computer Science', 'Data Science'];
  const availableTags = ['Network', 'Infrastructure', 'Lab Equipment', 'Examination', 'Software', 'Hostel', 'Administration'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      if (image) data.append('image', image);

      await complaintService.create(data);
      setSuccess('Complaint submitted successfully!');
      setTimeout(() => navigate('/student/my-complaints'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    }
  };

  return (
    <>
      <style>{pageStyles}</style>
      <div className="app-root">
        <BackgroundBlobs />
        <Navbar />
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 20px', position: 'relative', zIndex: 10 }}>
          <div className="glass-card">
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#0F172A', marginBottom: '24px' }}>Submit Complaint</h1>

            {error && <div style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)', color: '#fca5a5', padding: '12px', borderRadius: '10px', marginBottom: '16px' }}>{error}</div>}
            {success && <div style={{ background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.4)', color: '#86efac', padding: '12px', borderRadius: '10px', marginBottom: '16px' }}>{success}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: '#475569', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Department</label>
                <select className="glass-input" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} required>
                  <option value="">Select Department</option>
                  {departments.map((dept) => (<option key={dept} value={dept}>{dept}</option>))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: '#475569', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Category</label>
                <select className="glass-input" value={formData.tag} onChange={(e) => setFormData({ ...formData, tag: e.target.value })} required>
                  <option value="">Select Category</option>
                  {availableTags.map((tag) => (<option key={tag} value={tag}>{tag}</option>))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: '#475569', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Priority</label>
                <select className="glass-input" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: '#475569', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Description</label>
                <textarea
                  className="glass-input"
                  rows="6"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your issue in detail..."
                  required
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', color: '#475569', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Upload Image (Optional)</label>
                <input type="file" accept="image/*" className="glass-input" onChange={(e) => setImage(e.target.files[0])} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" id="anonymous" checked={formData.isAnonymous} onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })} />
                <label htmlFor="anonymous" style={{ color: '#475569', fontSize: '14px' }}>Submit anonymously</label>
              </div>

              <button type="submit" className="glass-btn" style={{ width: '100%', marginTop: '8px' }}>
                Submit Complaint
              </button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default SubmitComplaint;
