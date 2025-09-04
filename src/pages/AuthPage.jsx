 /**
 * Authentication Page
 * A combined landing page that allows users to switch between Login and Signup forms
 * using a tabbed interface. This can be used as an alternative to separate /login and /signup pages.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';
import { SignupForm } from '../components/auth/SignupForm';

const AuthPage = () => {
  // State to manage which tab ('login' or 'signup') is currently active.
  const [activeTab, setActiveTab] = useState('login');

  return (
    // Main container with gradient background
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Logo and Application Name */}
        <div className="flex justify-center items-center">
          <Link to="/" className="flex items-center space-x-3">
            <img src="/logo.svg" alt="YouthConnect Uganda Logo" className="h-12 w-12" />
            <span className="text-2xl font-bold text-foreground">YouthConnect</span>
          </Link>
        </div>

        {/* Tab Navigation for switching between forms */}
        <div className="mt-8">
          <div className="flex rounded-lg bg-muted p-1">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors duration-200 ${
                activeTab === 'login' ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors duration-200 ${
                activeTab === 'signup' ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Form Container - Renders the active form based on the state */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow-xl rounded-lg sm:px-10">
          {activeTab === 'login' ? <LoginForm /> : <SignupForm />}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
