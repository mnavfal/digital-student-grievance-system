import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { complaintService, userService } from '../services/api.js';
import { pageStyles, BackgroundBlobs } from '../components/SharedStyles.jsx';

function AdminDashboard() {
  const [stats, setStats] = useState({ totalComplaints: 0, totalStudents: 0, totalOfficers: 0, pending: 0, resolved: 0 });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [allComplaints, setAllComplaints] = useState([]);
  const [filters, setFilters] = useState({ startDate: '', endDate: '', category: '' });
  const [categories] = useState(['Network', 'Infrastructure', 'Lab Equipment', 'Examination', 'Software', 'Hostel', 'Administration']);
  const [feedbacks, setFeedbacks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.category) params.append('category', filters.category);

      const [complaintsRes, userStatsRes, feedbackRes] = await Promise.all([
        complaintService.getAllComplaints(params.toString()),
        userService.getStats(),
        complaintService.getAllFeedbacks().catch(() => ({ data: [] }))
      ]);
      const complaints = complaintsRes.data;
      const pending = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
      const resolved = complaints.filter(c => c.status === 'Resolved').length;

      setStats({
        totalComplaints: complaints.length,
        totalStudents: userStatsRes.data.totalStudents,
        totalOfficers: userStatsRes.data.totalOfficers,
        pending,
        resolved
      });
      setAllComplaints(complaints);
      setRecentComplaints(complaints.slice(0, 10));
      setFeedbacks(feedbackRes.data.slice(0, 5) || []);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const filteredRecentComplaints = statusFilter === 'All'
    ? recentComplaints
    : recentComplaints.filter(c => c.status === statusFilter);

  const statusButtons = [
    { label: 'All', count: recentComplaints.length, color: '#2563EB' },
    { label: 'Submitted', count: recentComplaints.filter(c => c.status === 'Submitted').length, color: '#8B5CF6' },
    { label: 'Under Review', count: recentComplaints.filter(c => c.status === 'Under Review').length, color: '#F59E0B' },
    { label: 'In Progress', count: recentComplaints.filter(c => c.status === 'In Progress').length, color: '#3B82F6' },
    { label: 'Resolved', count: recentComplaints.filter(c => c.status === 'Resolved').length, color: '#10B981' },
    { label: 'Closed', count: recentComplaints.filter(c => c.status === 'Closed').length, color: '#6B7280' }
  ];

  const generatePDF = () => {
    const groupedByMonth = {};

    allComplaints.forEach(complaint => {
      const date = new Date(complaint.createdAt);
      const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

      if (!groupedByMonth[monthYear]) {
        groupedByMonth[monthYear] = [];
      }
      groupedByMonth[monthYear].push(complaint);
    });

    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
      <html>
        <head>
          <title>Grievance Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { text-align: center; color: #F8FAFC; }
            h2 { color: #333; margin-top: 30px; border-bottom: 2px solid #F8FAFC; padding-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #F8FAFC; color: white; }
            .total { font-weight: bold; font-size: 18px; margin-top: 30px; text-align: center; }
            .month-count { color: #666; font-size: 14px; margin-top: 5px; }
          </style>
        </head>
        <body>
          <h1>Digital Student Grievance System - Report</h1>
          <p style="text-align: center; color: #666;">Generated on ${new Date().toLocaleDateString()}</p>
    `);

    Object.keys(groupedByMonth).sort((a, b) => new Date(a) - new Date(b)).forEach(monthYear => {
      const complaints = groupedByMonth[monthYear];
      printWindow.document.write(`
        <h2>${monthYear}</h2>
        <p class="month-count">Total Complaints: ${complaints.length}</p>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Department</th>
              <th>Tag</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
      `);

      complaints.forEach(complaint => {
        printWindow.document.write(`
          <tr>
            <td>${complaint.complaintId}</td>
            <td>${complaint.isAnonymous ? 'Anonymous' : complaint.studentId?.name || 'N/A'}</td>
            <td>${complaint.department}</td>
            <td>${complaint.tag}</td>
            <td>${complaint.status}</td>
            <td>${complaint.priority}</td>
            <td>${new Date(complaint.createdAt).toLocaleDateString()}</td>
          </tr>
        `);
      });

      printWindow.document.write(`
          </tbody>
        </table>
      `);
    });

    printWindow.document.write(`
          <div class="total">
            <p>TOTAL GRIEVANCES: ${allComplaints.length}</p>
          </div>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <>
      <style>{pageStyles}</style>
      <div className="app-root">
        <BackgroundBlobs />
        <Navbar />
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 20px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#0F172A', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>Admin Dashboard</h1>
            <button
              onClick={generatePDF}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
                transition: 'all 0.2s ease-in-out',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/>
                <path d="M6 14h12v8H6z"/>
              </svg>
              Print Report
            </button>
          </div>

          <div className="glass-card" style={{ marginBottom: '32px', background: '#FFFFFF', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#FFFFFF', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>🔍</span>
              Filter Complaints
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ color: '#0F172A', fontSize: '14px', display: 'block', marginBottom: '8px', fontWeight: '600' }}>From Date</label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: '2px solid rgba(139, 92, 246, 0.3)',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#0F172A',
                    fontSize: '14px',
                    backdropFilter: 'blur(10px)'
                  }}
                />
              </div>
              <div>
                <label style={{ color: '#0F172A', fontSize: '14px', display: 'block', marginBottom: '8px', fontWeight: '600' }}>To Date</label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: '2px solid rgba(139, 92, 246, 0.3)',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#0F172A',
                    fontSize: '14px',
                    backdropFilter: 'blur(10px)'
                  }}
                />
              </div>
              <div>
                <label style={{ color: '#0F172A', fontSize: '14px', display: 'block', marginBottom: '8px', fontWeight: '600' }}>Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: '2px solid rgba(139, 92, 246, 0.3)',
                    background: 'rgba(255,255,255,0.1)',
                    color: '#0F172A',
                    fontSize: '14px',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <option value="" style={{ background: '#FFFFFF', color: '#0F172A' }}>All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat} style={{ background: '#FFFFFF', color: '#0F172A' }}>{cat}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button
                  onClick={() => setFilters({ startDate: '', endDate: '', category: '' })}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '10px',
                    border: '2px solid rgba(239, 68, 68, 0.5)',
                    background: '#FFFFFF',
                    color: '#0F172A',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    width: '100%',
                    transition: 'all 0.2s ease-in-out',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            {[
              { label: 'Total Complaints', value: stats.totalComplaints, color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', icon: '📊' },
              { label: 'Pending', value: stats.pending, color: '#EF4444', gradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)', icon: '⏳' },
              { label: 'Resolved', value: stats.resolved, color: '#10B981', gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', icon: '✅' },
              { label: 'Students', value: stats.totalStudents, color: '#8B5CF6', gradient: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)', icon: '🎓' },
              { label: 'Officers', value: stats.totalOfficers, color: '#EC4899', gradient: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)', icon: '👨💼' }
            ].map((stat, i) => (
              <div key={i} style={{
                background: stat.gradient,
                padding: '24px',
                borderRadius: '16px',
                boxShadow: `0 8px 32px ${stat.color}40`,
                border: '1px solid #E2E8F0',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s ease-in-out',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ color: '#0F172A', fontSize: '14px', fontWeight: '600' }}>{stat.label}</h3>
                  <span style={{ fontSize: '24px' }}>{stat.icon}</span>
                </div>
                <p style={{ fontSize: '42px', fontWeight: 'bold', color: '#0F172A', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>{stat.value}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            <Link to="/admin/analytics" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                padding: '32px',
                borderRadius: '16px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E2E8F0'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>📊</div>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#FFFFFF', marginBottom: '8px' }}>View Analytics</h3>
                <p style={{ fontSize: '14px', color: '#475569' }}>Charts and detailed reports</p>
              </div>
            </Link>
            <Link to="/admin/manage-tags" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
                padding: '32px',
                borderRadius: '16px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E2E8F0'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>🏷️</div>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#FFFFFF', marginBottom: '8px' }}>Manage Tags</h3>
                <p style={{ fontSize: '14px', color: '#475569' }}>Assign officers to categories</p>
              </div>
            </Link>
            <Link to="/admin/view-feedback" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                padding: '32px',
                borderRadius: '16px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E2E8F0'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>⭐</div>
                <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#FFFFFF', marginBottom: '8px' }}>View All Feedback</h3>
                <p style={{ fontSize: '14px', color: '#475569' }}>See all student feedback</p>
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
              <span style={{ fontSize: '28px' }}>📢</span>
              Recent Complaints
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

            {filteredRecentComplaints.length === 0 ? (
              <p style={{ color: '#475569', textAlign: 'center', padding: '32px' }}>
                {statusFilter === 'All' ? 'No complaints yet' : `No ${statusFilter.toLowerCase()} complaints`}
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {filteredRecentComplaints.map((complaint) => (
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontWeight: '700', fontSize: '18px', color: '#0F172A', marginBottom: '8px' }}>{complaint.complaintId}</h3>
                        <p style={{ fontSize: '14px', color: '#475569', marginBottom: '4px' }}>
                          👤 {complaint.isAnonymous ? 'Anonymous' : complaint.studentId?.name} - {complaint.department}
                        </p>
                        <p style={{ fontSize: '13px', color: '#475569', marginBottom: '8px' }}>
                          🏷️ {complaint.tag}
                        </p>
                        <p style={{ fontSize: '12px', color: '#475569' }}>
                          📅 Submitted: {new Date(complaint.createdAt).toLocaleString()}
                        </p>
                        {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
                          <p style={{ fontSize: '12px', color: '#475569' }}>
                            🔄 Updated: {new Date(complaint.updatedAt).toLocaleString()}
                          </p>
                        )}
                      </div>
                      <span style={{
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '13px',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                        color: '#FFFFFF',
                        height: 'fit-content',
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)'
                      }}>
                        {complaint.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{
            background: '#FFFFFF',
            padding: '28px',
            borderRadius: '16px',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
            marginTop: '32px'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0F172A', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>⭐</span>
              Recent Feedback
            </h2>
            {feedbacks.length === 0 ? (
              <p style={{ color: '#475569', textAlign: 'center', padding: '32px' }}>No feedback yet</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {feedbacks.map((feedback) => (
                  <div key={feedback._id} style={{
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <h3 style={{ fontWeight: '700', fontSize: '16px', color: '#0F172A', marginBottom: '4px' }}>
                          📢 Complaint: {feedback.complaintId?.complaintId || 'N/A'}
                        </h3>
                        <p style={{ fontSize: '14px', color: '#475569' }}>
                          👤 Student: {feedback.studentId?.name || 'Anonymous'}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#FCD34D', fontSize: '20px', textShadow: '0 2px 8px rgba(252, 211, 77, 0.5)' }}>
                          {'⭐'.repeat(feedback.rating)}
                        </div>
                        <p style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>
                          {new Date(feedback.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p style={{ fontSize: '14px', color: '#0F172A', marginTop: '12px', lineHeight: '1.6', fontStyle: 'italic' }}>
                      "{feedback.comment}"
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

export default AdminDashboard;
