'use client';

import { MainLayout } from '@/components/main-layout';

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="py-20 px-4">
        <div className="container max-w-3xl">
          <h1 className="text-5xl font-bold text-primary-800 mb-8">About FairTrust AI</h1>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p>
              FairTrust AI is dedicated to advancing ethical artificial intelligence through comprehensive bias detection and mitigation tools. We believe that fair AI is essential for building trust in machine learning systems across all industries.
            </p>

            <h2 className="text-3xl font-bold text-primary-800 mt-12 mb-4">Our Mission</h2>
            <p>
              To empower organizations to build fair, transparent, and ethical AI systems by providing advanced bias detection tools and insights that drive responsible innovation.
            </p>

            <h2 className="text-3xl font-bold text-primary-800 mt-12 mb-4">Why Bias Matters</h2>
            <p>
              Bias in AI systems can perpetuate discrimination, undermine fairness, and damage trust in technology. From hiring algorithms to credit scoring systems, unchecked bias can have serious real-world consequences. FairTrust AI helps organizations identify and mitigate these risks.
            </p>

            <h2 className="text-3xl font-bold text-primary-800 mt-12 mb-4">Our Approach</h2>
            <p>
              We combine cutting-edge machine learning research with practical tools designed for real-world use. Our platform enables data scientists, ML engineers, and business leaders to work together to understand and address bias in their models.
            </p>

            <h2 className="text-3xl font-bold text-primary-800 mt-12 mb-4">What We Offer</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Comprehensive bias analysis across multiple dimensions</li>
              <li>Real-time detection and alerting</li>
              <li>Actionable insights and recommendations</li>
              <li>Integration with popular ML frameworks</li>
              <li>Team collaboration and reporting tools</li>
            </ul>

            <p className="text-center text-accent-500 font-bold text-xl mt-12">
              Building fair AI, one model at a time.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
