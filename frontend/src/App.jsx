import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage.jsx';
import Welcome from './pages/Welcome.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import SubmitComplaint from './pages/SubmitComplaint.jsx';
import MyComplaints from './pages/MyComplaints.jsx';
import FeedbackPage from './pages/FeedbackPage.jsx';
import ViewFeedbackPage from './pages/ViewFeedbackPage.jsx';
import OfficerDashboard from './pages/OfficerDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ManageTags from './pages/ManageTags.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import ChatBot from './components/chatbot.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/submit-complaint" element={<SubmitComplaint />} />
        <Route path="/student/my-complaints" element={<MyComplaints />} />
        <Route path="/student/feedback/:complaintId" element={<FeedbackPage />} />
        <Route path="/student/view-feedback" element={<ViewFeedbackPage />} />
        <Route path="/officer/dashboard" element={<OfficerDashboard />} />
        <Route path="/officer/view-feedback" element={<ViewFeedbackPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manage-tags" element={<ManageTags />} />
        <Route path="/admin/analytics" element={<AnalyticsPage />} />
        <Route path="/admin/view-feedback" element={<ViewFeedbackPage />} />
      </Routes>
      <ChatBot />
    </BrowserRouter>
  );
}

export default App;
