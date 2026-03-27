'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { DashboardLayout } from '@/components/dashboard-layout';

export default function ReportsPage() {
  const reports = [
    {
      id: 1,
      name: 'Credit Scoring Model Analysis',
      date: 'Mar 20, 2024',
      fairnessScore: 82,
      biasIssues: 3,
      status: 'Completed',
    },
    {
      id: 2,
      name: 'Hiring Algorithm Review',
      date: 'Mar 18, 2024',
      fairnessScore: 91,
      biasIssues: 1,
      status: 'Completed',
    },
    {
      id: 3,
      name: 'Loan Approval System',
      date: 'Mar 15, 2024',
      fairnessScore: 75,
      biasIssues: 5,
      status: 'Completed',
    },
    {
      id: 4,
      name: 'Customer Segmentation',
      date: 'Mar 12, 2024',
      fairnessScore: 88,
      biasIssues: 2,
      status: 'Completed',
    },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-primary-800 mb-2">Analysis Reports</h1>
            <p className="text-muted-foreground">
              View detailed reports of all your bias detection analyses
            </p>
          </div>

          {/* Filter/Sort */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg border border-border bg-white hover:bg-primary-50 transition-colors font-medium text-sm">
                All Reports
              </button>
              <button className="px-4 py-2 rounded-lg border border-border bg-white hover:bg-primary-50 transition-colors font-medium text-sm">
                High Risk
              </button>
              <button className="px-4 py-2 rounded-lg border border-border bg-white hover:bg-primary-50 transition-colors font-medium text-sm">
                This Month
              </button>
            </div>
            <input
              type="text"
              placeholder="Search reports..."
              className="px-4 py-2 border border-border rounded-lg w-full md:w-48 focus:outline-none focus:ring-2 focus:ring-primary-blue"
            />
          </div>

          {/* Reports Table */}
          <div className="bg-white border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-50 border-b border-border">
                  <tr>
                    <th className="text-left px-6 py-4 font-bold text-primary-800">Model Name</th>
                    <th className="text-left px-6 py-4 font-bold text-primary-800">Date</th>
                    <th className="text-left px-6 py-4 font-bold text-primary-800">Fairness Score</th>
                    <th className="text-left px-6 py-4 font-bold text-primary-800">Issues Found</th>
                    <th className="text-left px-6 py-4 font-bold text-primary-800">Status</th>
                    <th className="text-left px-6 py-4 font-bold text-primary-800">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {reports.map((report) => (
                    <tr
                      key={report.id}
                      className="hover:bg-primary-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-primary-800">{report.name}</p>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{report.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                report.fairnessScore >= 85
                                  ? 'bg-green-500'
                                  : report.fairnessScore >= 75
                                    ? 'bg-yellow-500'
                                    : 'bg-red-500'
                              }`}
                              style={{ width: `${report.fairnessScore}%` }}
                            />
                          </div>
                          <span className="font-bold text-primary-800">{report.fairnessScore}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                            report.biasIssues === 0
                              ? 'bg-green-50 text-green-700'
                              : report.biasIssues <= 2
                                ? 'bg-yellow-50 text-yellow-700'
                                : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {report.biasIssues}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-3 py-1 rounded-lg bg-green-50 text-green-700 text-sm font-semibold">
                          {report.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-primary-blue hover:text-primary-800 font-semibold transition-colors">
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing 1-4 of {reports.length} reports
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-border rounded-lg hover:bg-primary-50 transition-colors">
                ←
              </button>
              <button className="px-4 py-2 bg-primary-800 text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-border rounded-lg hover:bg-primary-50 transition-colors">
                2
              </button>
              <button className="px-4 py-2 border border-border rounded-lg hover:bg-primary-50 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
