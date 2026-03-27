'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { DashboardLayout } from '@/components/dashboard-layout';

export default function AnalysisPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-primary-800 mb-2">Model Analysis</h1>
            <p className="text-muted-foreground">
              Detailed bias analysis and fairness metrics
            </p>
          </div>

          {/* Analysis Selector */}
          <div className="bg-white border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-primary-800 mb-6">Select Analysis</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  name: 'Credit Scoring Model',
                  date: 'Mar 20, 2024',
                  status: 'Completed',
                  score: '82%',
                },
                {
                  name: 'Hiring Algorithm',
                  date: 'Mar 18, 2024',
                  status: 'Completed',
                  score: '91%',
                },
              ].map((analysis, i) => (
                <div
                  key={i}
                  className="p-6 border-2 border-border rounded-xl hover:border-primary-400 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-primary-800">{analysis.name}</h3>
                    <span className="text-2xl font-bold text-accent-500">{analysis.score}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{analysis.date}</p>
                  <span className="inline-block px-3 py-1 rounded-lg bg-green-50 text-green-700 text-sm font-semibold">
                    {analysis.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics Overview */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'Fairness Score', value: '82%', icon: '⭐' },
              { label: 'High Risk Issues', value: '3', icon: '⚠️' },
              { label: 'Protected Groups', value: '4', icon: '👥' },
              { label: 'Last Updated', value: 'Mar 20', icon: '📅' },
            ].map((metric, i) => (
              <div key={i} className="bg-white border border-border rounded-xl p-6">
                <div className="text-3xl mb-2">{metric.icon}</div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold text-primary-800 mt-1">{metric.value}</p>
              </div>
            ))}
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary-800">Bias Detection Results</h2>

            {/* Result Cards */}
            {[
              {
                title: 'Demographic Parity',
                status: 'High Risk',
                description: 'Disparate impact detected across gender groups',
                details: 'Female: 45% approval | Male: 62% approval',
              },
              {
                title: 'Equalized Odds',
                status: 'Warning',
                description: 'False positive rate differs significantly',
                details: 'Group A: 12% FPR | Group B: 8% FPR',
              },
              {
                title: 'Calibration',
                status: 'Low Risk',
                description: 'Predictions well-calibrated across groups',
                details: 'Calibration gap: 2.1%',
              },
            ].map((result, i) => (
              <div key={i} className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg text-primary-800">{result.title}</h3>
                  <span
                    className={`inline-block px-4 py-2 rounded-lg font-semibold text-sm ${
                      result.status === 'High Risk'
                        ? 'bg-red-50 text-red-700'
                        : result.status === 'Warning'
                          ? 'bg-yellow-50 text-yellow-700'
                          : 'bg-green-50 text-green-700'
                    }`}
                  >
                    {result.status}
                  </span>
                </div>
                <p className="text-muted-foreground mb-2">{result.description}</p>
                <p className="text-sm text-muted-foreground font-mono bg-primary-50 p-3 rounded-lg">
                  {result.details}
                </p>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          <div className="bg-accent-50 border border-accent-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-primary-800 mb-6">Recommendations</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-accent-500">1.</span>
                <span>Investigate gender-based disparities in approval rates</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-500">2.</span>
                <span>Review feature engineering for potentially biased signals</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-500">3.</span>
                <span>Consider fairness constraints during model retraining</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-500">4.</span>
                <span>Implement stratified cross-validation by protected attributes</span>
              </li>
            </ul>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
