import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { tagService, userService } from '../services/api.js';

function ManageTags() {
  const [tags, setTags] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', assignedOfficer: '' });

  const availableTags = ['Network', 'Infrastructure', 'Lab Equipment', 'Examination', 'Software', 'Hostel', 'Administration'];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tagsRes, officersRes] = await Promise.all([tagService.getAll(), userService.getOfficers()]);
      setTags(tagsRes.data);
      setOfficers(officersRes.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await tagService.create(formData);
      setFormData({ name: '', assignedOfficer: '' });
      setShowForm(false);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

        .tags-root {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f766e 0%, #0891b2 50%, #06b6d4 100%);
          font-family: 'Space Grotesk', sans-serif;
          position: relative;
          padding-bottom: 40px;
        }

        .grid-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image:
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 50px 50px;
          opacity: 0.3;
        }

        .morphic-card {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(16px);
          border: 1.5px solid rgba(255, 255, 255, 0.25);
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          position: relative;
          overflow: hidden;
        }
        .morphic-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #06b6d4, #10b981, #06b6d4);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .tag-item {
          background: '#FFFFFF';
          border: '1px solid #E2E8F0';
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s;
        }
        .tag-item:hover {
          transform: translateX(8px);
          border-color: rgba(255,255,255,0.4);
        }

        .neon-btn {
          background: linear-gradient(135deg, #10b981, #06b6d4);
          color: white;
          padding: 14px 32px;
          border-radius: 12px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 20px rgba(16, 185, 129, 0.4);
        }
        .neon-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 28px rgba(16, 185, 129, 0.6);
        }

        .cyber-input {
          width: 100%;
          padding: 14px 18px;
          background: rgba(255,255,255,0.1);
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 12px;
          color: white;
          font-size: 15px;
          outline: none;
          transition: all 0.3s;
        }
        .cyber-input:focus {
          border-color: #10b981;
          background: rgba(255,255,255,0.15);
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2);
        }
        .cyber-input option {
          background: #0f766e;
          color: white;
        }
      `}</style>

      <div className="tags-root">
        <div className="grid-bg" />
        <Navbar />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div>
              <h1 style={{ fontSize: '42px', fontWeight: '700', color: '#0F172A', marginBottom: '8px' }}>Manage Tags</h1>
              <p style={{ fontSize: '16px', color: '#475569' }}>Assign officers to complaint categories</p>
            </div>
            <button onClick={() => setShowForm(!showForm)} className="neon-btn">
              {showForm ? '✕ Cancel' : '+ Add New Tag'}
            </button>
          </div>

          {showForm && (
            <div className="morphic-card" style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#0F172A', marginBottom: '24px' }}>Create New Tag</h2>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', color: '#0F172A', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                    Tag Name
                  </label>
                  <select className="cyber-input" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required>
                    <option value="">Select Tag</option>
                    {availableTags.map((tag) => (<option key={tag} value={tag}>{tag}</option>))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', color: '#0F172A', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                    Assign Officer
                  </label>
                  <select className="cyber-input" value={formData.assignedOfficer} onChange={(e) => setFormData({ ...formData, assignedOfficer: e.target.value })} required>
                    <option value="">Select Officer</option>
                    {officers.map((officer) => (<option key={officer._id} value={officer._id}>{officer.name} - {officer.email}</option>))}
                  </select>
                </div>
                <button type="submit" className="neon-btn" style={{ width: 'fit-content' }}>
                  Create Tag
                </button>
              </form>
            </div>
          )}

          <div className="morphic-card">
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#0F172A', marginBottom: '24px' }}>Existing Tags</h2>
            {tags.length === 0 ? (
              <p style={{ color: '#475569', textAlign: 'center', padding: '40px' }}>No tags created yet</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {tags.map((tag) => (
                  <div key={tag._id} className="tag-item">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#0F172A', marginBottom: '6px' }}>
                          {tag.name}
                        </h3>
                        <p style={{ fontSize: '14px', color: '#475569' }}>
                          Officer: {tag.assignedOfficer?.name} • {tag.assignedOfficer?.email}
                        </p>
                      </div>
                      <button
                        onClick={() => tagService.delete(tag._id).then(fetchData)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.2)',
                          border: '1px solid rgba(239, 68, 68, 0.4)',
                          color: '#fca5a5',
                          padding: '10px 20px',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.3)'}
                        onMouseOut={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.2)'}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ManageTags;
