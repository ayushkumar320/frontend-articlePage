import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './components/Landing';
import AuthFlow from './components/Auth/AuthFlow';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import UserDashboard from './components/Dashboard/UserDashboard';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'admin' | 'user' | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If user is logged in, show appropriate dashboard
  if (user) {
    return user.role === 'admin' ? <AdminDashboard /> : <UserDashboard />;
  }

  // If role is selected but not logged in, show auth flow
  if (selectedRole) {
    return (
      <AuthFlow
        role={selectedRole}
        onBack={() => setSelectedRole(null)}
      />
    );
  }

  // Show landing page for role selection
  return <Landing onRoleSelect={setSelectedRole} />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;