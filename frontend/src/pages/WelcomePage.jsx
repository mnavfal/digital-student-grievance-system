import React from 'react';
import { useNavigate } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';
import FlowStep from '../components/FlowStep';
import Footer from '../components/Footer';

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white text-slate-900 py-4 px-6 shadow-lg">
        <h1 className="text-2xl font-bold">Digital Student Grievance System</h1>
      </div>

      <section className="min-h-screen flex items-center justify-center bg-white text-slate-900 px-6">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg text-slate-900">
            Digital Student Grievance Redressal System
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-slate-600">
            A modern platform to submit, track, and resolve student complaints efficiently and transparently
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/login')}
              className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 ease-in-out border-2 border-white"
            >
              Admin Login
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 ease-in-out border-2 border-white"
            >
              Officer Login
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-blue-400 px-8 py-4 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 ease-in-out "
            >
              Student Login
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">About the System</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-slate-50 p-8 rounded-xl shadow-lg">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Students</h3>
              <p className="text-slate-500">Submit grievances online with ease and track their resolution status in real-time</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl shadow-lg">
              <div className="text-5xl mb-4">👨‍💼</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Officers</h3>
              <p className="text-slate-500">Review assigned complaints and resolve issues efficiently with proper documentation</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl shadow-lg">
              <div className="text-5xl mb-4">👨‍💻</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Admin</h3>
              <p className="text-slate-500">Monitor all complaints, view analytics, and manage system tags and officers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">System Workflow</h2>
          <div className="flex flex-col items-center">
            <FlowStep
              icon="📝"
              title="Student Submits Complaint"
              description="Student files a grievance with details and attachments"
            />
            <FlowStep
              icon="🔄"
              title="System Assigns Officer"
              description="Automatic assignment based on complaint tags"
            />
            <FlowStep
              icon="👁️"
              title="Officer Reviews Issue"
              description="Assigned officer examines and works on resolution"
            />
            <FlowStep
              icon="✅"
              title="Issue Resolved"
              description="Officer updates status and uploads proof"
            />
            <FlowStep
              icon="📧"
              title="Student Notified"
              description="Email notification sent to student"
            />
            <FlowStep
              icon="⭐"
              title="Feedback Provided"
              description="Student rates the resolution quality"
              isLast={true}
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🕵️"
              title="Anonymous Complaints"
              description="Submit grievances anonymously to protect student identity"
            />
            <FeatureCard
              icon="📸"
              title="Image Upload"
              description="Attach images as evidence to support your complaint"
            />
            <FeatureCard
              icon="📊"
              title="Complaint Timeline"
              description="Track every status update with detailed timeline view"
            />
            <FeatureCard
              icon="🚨"
              title="Priority Levels"
              description="Complaints categorized by urgency for faster resolution"
            />
            <FeatureCard
              icon="📧"
              title="Email Notifications"
              description="Automatic email alerts for status changes and updates"
            />
            <FeatureCard
              icon="💬"
              title="Feedback System"
              description="Rate and review the resolution quality after closure"
            />
            <FeatureCard
              icon="📈"
              title="Analytics Dashboard"
              description="Visual charts and statistics for complaint insights"
            />
            <FeatureCard
              icon="🏷️"
              title="Tag Management"
              description="Organize complaints with customizable category tags"
            />
            <FeatureCard
              icon="🔒"
              title="Secure Platform"
              description="JWT authentication and role-based access control"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-purple-500">
              <div className="text-6xl mb-4 text-center">🎓</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Student</h3>
              <ul className="space-y-3 text-slate-500">
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">✓</span>
                  <span>Submit grievance with details</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">✓</span>
                  <span>Track complaint status</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">✓</span>
                  <span>View timeline updates</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">✓</span>
                  <span>Provide feedback on resolution</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-indigo-500">
              <div className="text-6xl mb-4 text-center">👨‍💼</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Officer</h3>
              <ul className="space-y-3 text-slate-500">
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">✓</span>
                  <span>View assigned complaints</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">✓</span>
                  <span>Update complaint status</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">✓</span>
                  <span>Upload resolution proof</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">✓</span>
                  <span>Communicate with students</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-blue-500">
              <div className="text-6xl mb-4 text-center">👨‍💻</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Admin</h3>
              <ul className="space-y-3 text-slate-500">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Monitor all complaints</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>View analytics dashboard</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Manage tags and categories</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Oversee officer assignments</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">System Architecture</h2>
          <div className="flex flex-col items-center space-y-8">
            <div className="bg-slate-50 text-white rounded-2xl p-8 shadow-xl w-80 text-center">
              <div className="text-5xl mb-3">⚛️</div>
              <h3 className="text-2xl font-bold mb-2">Frontend</h3>
              <p className="text-slate-500">React + Tailwind CSS</p>
            </div>
            <div className="text-5xl text-indigo-400">↓</div>
            <div className="bg-slate-50 text-white rounded-2xl p-8 shadow-xl w-80 text-center">
              <div className="text-5xl mb-3">🚀</div>
              <h3 className="text-2xl font-bold mb-2">Backend API</h3>
              <p className="text-slate-500">Node.js + Express</p>
            </div>
            <div className="text-5xl text-indigo-400">↓</div>
            <div className="bg-slate-50 text-white rounded-2xl p-8 shadow-xl w-80 text-center">
              <div className="text-5xl mb-3">🗄️</div>
              <h3 className="text-2xl font-bold mb-2">Database</h3>
              <p className="text-slate-500">MongoDB</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white text-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">Start Reporting and Resolving Issues Efficiently</h2>
          <p className="text-xl mb-10 text-slate-600">
            Join our platform today and experience seamless grievance management
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-blue-400 px-10 py-4 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 ease-in-out "
            >
              Login Now
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 ease-in-out border-2 border-white"
            >
              Submit Complaint
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default WelcomePage;
