'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchFact = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/facts');
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      console.error('Error fetching fact:', error);
      setFact('Failed to load fact. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto pt-20">
        <h1 className="text-5xl font-bold text-center text-indigo-900 mb-4">
          Random Fact Generator
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Click the button below to discover something new!
        </p>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          {fact ? (
            <p className="text-lg text-gray-700 text-center min-h-[100px] flex items-center justify-center">
              {fact}
            </p>
          ) : (
            <p className="text-gray-400 text-center min-h-[100px] flex items-center justify-center">
              Click below to get a random fact
            </p>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={fetchFact}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Get Random Fact'}
          </button>
        </div>

        <div className="mt-12 flex justify-center gap-4">
          <Link
            href="/about"
            className="bg-white hover:bg-gray-50 text-indigo-600 font-semibold py-2 px-6 rounded-lg shadow transition-colors"
          >
            About
          </Link>
          <Link
            href="/history"
            className="bg-white hover:bg-gray-50 text-indigo-600 font-semibold py-2 px-6 rounded-lg shadow transition-colors"
          >
            History
          </Link>
          <Link
            href="/contact"
            className="bg-white hover:bg-gray-50 text-indigo-600 font-semibold py-2 px-6 rounded-lg shadow transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}