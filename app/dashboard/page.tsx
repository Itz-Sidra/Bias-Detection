'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@/lib/auth-context';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-2xl p-8">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.displayName || 'User'}!</h1>
            <p className="text-gray-100">Here&apos;s your bias detection overview and recent activity.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'Total Analyses', value: '12', icon: '📊' },
              { label: 'Datasets', value: '8', icon: '📁' },
              { label: 'Bias Issues Found', value: '23', icon: '⚠️' },
              { label: 'Avg. Fairness Score', value: '87%', icon: '⭐' },
            ].map((stat, i) => (
              <div key={i} className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">{stat.icon}</div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-primary-800">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Analyses */}
          <div className="bg-white border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-primary-800 mb-6">Recent Analyses</h2>
            <div className="space-y-4">
              {[
                { name: 'Credit Scoring Model', date: '2 hours ago', status: 'Completed', score: '82%' },
                { name: 'Hiring Algorithm', date: '1 day ago', status: 'Completed', score: '91%' },
                { name: 'Loan Approval System', date: '3 days ago', status: 'Completed', score: '75%' },
              ].map((analysis, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-primary-50 transition-colors"
                >
                  <div>
                    <p className="font-bold text-primary-800">{analysis.name}</p>
                    <p className="text-sm text-muted-foreground">{analysis.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">{analysis.status}</p>
                    <p className="text-lg font-bold text-primary-800">{analysis.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-accent-50 border border-accent-200 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">📤</div>
              <h3 className="text-xl font-bold text-primary-800 mb-2">Upload New Dataset</h3>
              <p className="text-muted-foreground mb-4">
                Analyze bias in your machine learning models
              </p>
              <a
                href="/dashboard/upload"
                className="inline-block px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:shadow-lg transition-shadow"
              >
                Get Started
              </a>
            </div>

            <div className="bg-primary-50 border border-primary-200 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-primary-800 mb-2">View Reports</h3>
              <p className="text-muted-foreground mb-4">
                Check detailed fairness analysis and recommendations
              </p>
              <a
                href="/dashboard/reports"
                className="inline-block px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-primary-800 to-primary-600 hover:shadow-lg transition-shadow"
              >
                View Reports
              </a>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
