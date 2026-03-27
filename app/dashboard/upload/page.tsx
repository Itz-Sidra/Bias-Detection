'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/protected-route';
import { DashboardLayout } from '@/components/dashboard-layout';

export default function UploadPage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisName, setAnalysisName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + Math.random() * 30;
      });
    }, 300);

    // Simulate upload completion
    setTimeout(() => {
      setUploadProgress(100);
      clearInterval(interval);
      setTimeout(() => {
        setIsUploading(false);
        setFileName(null);
        setAnalysisName('');
        setUploadProgress(0);
      }, 500);
    }, 2000);
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-primary-800 mb-2">Upload Dataset</h1>
            <p className="text-muted-foreground">
              Upload your dataset or model outputs to analyze for bias
            </p>
          </div>

          {/* Upload Form */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left - Upload Card */}
            <div className="bg-white border-2 border-dashed border-primary-200 rounded-2xl p-12 text-center hover:border-primary-400 transition-colors">
              <div className="text-6xl mb-4">📁</div>
              <h3 className="text-xl font-bold text-primary-800 mb-2">Drag and drop your file</h3>
              <p className="text-muted-foreground mb-6">
                or click to select from your computer
              </p>
              <label className="inline-block">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".csv,.xlsx,.json"
                />
                <span className="inline-block px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-primary-800 to-primary-600 hover:shadow-lg transition-shadow cursor-pointer">
                  Choose File
                </span>
              </label>
              <p className="text-xs text-muted-foreground mt-6">
                Supported: CSV, XLSX, JSON (Max 100MB)
              </p>

              {fileName && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-semibold text-green-700">✓ {fileName}</p>
                </div>
              )}
            </div>

            {/* Right - Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Analysis Name */}
              <div>
                <label htmlFor="analysisName" className="block text-sm font-semibold text-primary-800 mb-2">
                  Analysis Name
                </label>
                <input
                  id="analysisName"
                  type="text"
                  value={analysisName}
                  onChange={(e) => setAnalysisName(e.target.value)}
                  placeholder="e.g., Q4 Hiring Model Analysis"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-primary-800 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  id="description"
                  placeholder="Add any relevant notes about this analysis..."
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Model Type */}
              <div>
                <label htmlFor="modelType" className="block text-sm font-semibold text-primary-800 mb-2">
                  Model Type
                </label>
                <select
                  id="modelType"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                  required
                >
                  <option>Select a model type...</option>
                  <option>Classification</option>
                  <option>Regression</option>
                  <option>Ranking</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!fileName || !analysisName || isUploading}
                className="w-full py-3 rounded-lg font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? 'Uploading...' : 'Start Analysis'}
              </button>

              {/* Upload Progress */}
              {isUploading && (
                <div className="space-y-2">
                  <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-accent-500 to-accent-600 h-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-sm text-center text-muted-foreground">{Math.round(uploadProgress)}%</p>
                </div>
              )}
            </form>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 bg-primary-50 border border-primary-200 rounded-2xl p-8">
            <div>
              <h4 className="font-bold text-primary-800 mb-2">🔒 Secure</h4>
              <p className="text-sm text-muted-foreground">
                Your data is encrypted and stored securely
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary-800 mb-2">⚡ Fast</h4>
              <p className="text-sm text-muted-foreground">
                Analysis completes in minutes, not hours
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary-800 mb-2">📊 Comprehensive</h4>
              <p className="text-sm text-muted-foreground">
                Get detailed fairness metrics and insights
              </p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
