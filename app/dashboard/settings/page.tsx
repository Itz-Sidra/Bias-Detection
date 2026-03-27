'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/protected-route';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@/lib/auth-context';

export default function SettingsPage() {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [saveMessage, setSaveMessage] = useState('');

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement profile update via API
    setSaveMessage('Profile updated successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-primary-800 mb-2">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account and preferences
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-border">
            <button className="px-4 py-3 border-b-2 border-accent-500 font-bold text-primary-800">
              Profile
            </button>
            <button className="px-4 py-3 text-muted-foreground font-medium hover:text-primary-800">
              Security
            </button>
            <button className="px-4 py-3 text-muted-foreground font-medium hover:text-primary-800">
              Notifications
            </button>
            <button className="px-4 py-3 text-muted-foreground font-medium hover:text-primary-800">
              Billing
            </button>
          </div>

          {/* Profile Settings */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left - Avatar */}
            <div className="space-y-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white text-4xl font-bold">
                {user?.email?.[0].toUpperCase()}
              </div>
              <button className="text-primary-blue hover:text-primary-800 font-medium transition-colors">
                Change Avatar →
              </button>
            </div>

            {/* Right - Form */}
            <form onSubmit={handleSaveProfile} className="md:col-span-2 space-y-6">
              {/* Success Message */}
              {saveMessage && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                  ✓ {saveMessage}
                </div>
              )}

              {/* Display Name */}
              <div>
                <label htmlFor="displayName" className="block text-sm font-semibold text-primary-800 mb-2">
                  Full Name
                </label>
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-primary-800 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-4 py-3 border border-border rounded-lg bg-muted text-muted-foreground cursor-not-allowed"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Email cannot be changed. Contact support if needed.
                </p>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                className="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:shadow-lg transition-shadow"
              >
                Save Changes
              </button>
            </form>
          </div>

          {/* Danger Zone */}
          <div className="border-t border-border pt-8">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-red-700 mb-2">Danger Zone</h3>
              <p className="text-red-600 mb-6">
                Irreversible and destructive actions
              </p>
              <button className="px-8 py-3 rounded-lg font-bold text-white bg-red-600 hover:bg-red-700 transition-colors">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
