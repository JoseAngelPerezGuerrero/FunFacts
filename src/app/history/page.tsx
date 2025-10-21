'use client';

import { useState } from 'react';

const History = () => {
  const [history] = useState([
    { id: 1, fact: 'Honey never spoils. Archaeologists have found 3000-year-old honey in Egyptian tombs.', date: '2024-01-15' },
    { id: 2, fact: 'A group of flamingos is called a flamboyance.', date: '2024-01-14' },
    { id: 3, fact: 'Octopuses have three hearts and blue blood.', date: '2024-01-13' },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 p-8">
      <div className="max-w-4xl mx-auto pt-20">
        <h1 className="text-4xl font-bold text-teal-900 mb-6">
          Fact History
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {history.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No facts viewed yet. Go to the home page to get started!
            </p>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="border-l-4 border-teal-500 pl-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <p className="text-gray-700 mb-2">{item.fact}</p>
                  <p className="text-sm text-gray-500">Viewed on: {item.date}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
              Clear History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;