'use client';

import Link from 'next/link';
import { MainLayout } from '@/components/main-layout';

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-primary-50 to-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="order-2 md:order-1">
              <div className="inline-block px-4 py-2 bg-accent-50 rounded-full border border-accent-200 mb-6">
                <span className="text-sm font-bold text-accent-600">Welcome to FairTrust AI</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-primary-800 mb-6 leading-tight">
                Detect Bias in Your{' '}
                <span className="text-accent-500">AI Models</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                FairTrust AI provides advanced bias detection and analysis tools to ensure your machine learning models are fair, transparent, and ethical.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/signup"
                  className="px-8 py-4 rounded-lg font-bold text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:shadow-xl hover:-translate-y-1 transition-all text-center"
                >
                  Get Started Free
                </Link>
                <Link
                  href="#features"
                  className="px-8 py-4 rounded-lg font-bold text-primary-800 border-2 border-primary-800 hover:bg-primary-50 transition-all text-center"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="w-full max-w-md aspect-square bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl shadow-2xl flex items-center justify-center text-white">
                <div className="text-center p-8">
                  <div className="text-6xl font-black mb-4">⚖️</div>
                  <p className="text-xl font-bold">Fair AI Analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 px-4">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-800 mb-4">
              Comprehensive Bias Detection
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform offers advanced tools to detect, analyze, and mitigate bias in your AI models.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '📊',
                title: 'Detailed Analysis',
                description: 'Comprehensive bias analysis across multiple dimensions and metrics.',
              },
              {
                icon: '🔍',
                title: 'Real-time Detection',
                description: 'Identify bias issues before they impact your users and results.',
              },
              {
                icon: '📈',
                title: 'Performance Tracking',
                description: 'Monitor fairness metrics and improvements over time.',
              },
              {
                icon: '🛠️',
                title: 'Easy Integration',
                description: 'Seamlessly integrate with your existing ML pipelines.',
              },
              {
                icon: '🔐',
                title: 'Enterprise Security',
                description: 'Bank-level security and compliance with industry standards.',
              },
              {
                icon: '👥',
                title: 'Team Collaboration',
                description: 'Work together with your team on bias mitigation strategies.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-background border border-border hover:border-accent-500 hover:shadow-lg transition-all"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-primary-800 mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 bg-primary-800 text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Build Fair AI?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join thousands of organizations using FairTrust AI to ensure ethical and fair machine learning.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 rounded-lg font-bold text-primary-800 bg-accent-500 hover:bg-accent-600 hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
