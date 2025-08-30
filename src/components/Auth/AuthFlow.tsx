import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import AuthForm from './AuthForm';

interface AuthFlowProps {
  role: 'admin' | 'user';
  onBack: () => void;
}

const AuthFlow: React.FC<AuthFlowProps> = ({ role, onBack }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState('');
  const { login, register, loading } = useAuth();

  const handleSubmit = async (email: string, password: string, name?: string) => {
    setError('');
    
    try {
      console.log('AuthFlow handleSubmit called with:', { email, mode, role, name });
      let success = false;
      
      if (mode === 'login') {
        console.log('Calling login...');
        success = await login(email, password, role);
      } else {
        console.log('Calling register...');
        success = await register(email, password, role, name);
      }
      
      console.log('Auth result:', success);
      
      if (!success) {
        setError(`${mode === 'login' ? 'Login' : 'Registration'} failed. Please try again.`);
      }
    } catch (err) {
      console.error('AuthFlow error:', err);
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="relative">
      <AuthForm
        mode={mode}
        role={role}
        onSubmit={handleSubmit}
        onBack={onBack}
        loading={loading}
      />
      
      {/* Mode Toggle Overlay */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 shadow-lg">
          <p className="text-gray-600 text-sm">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="ml-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      {/* Error Toast */}
      {error && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
          {error}
        </div>
      )}
    </div>
  );
};

export default AuthFlow;