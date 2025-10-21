import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-3xl mx-auto pt-20">
        <h1 className="text-4xl font-bold text-purple-900 mb-6">
          About Random Facts
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Welcome to the Random Fact Generator! This simple app delivers fascinating tidbits 
            of information at the click of a button.
          </p>
          
          <p className="text-gray-700 leading-relaxed">
            Our collection includes fun facts about nature, history, science, and the world 
            around us. Each fact is carefully curated to be both interesting and true.
          </p>
          
          <p className="text-gray-700 leading-relaxed">
            Whether you're looking to learn something new, find conversation starters, or 
            just pass the time, we've got you covered with randomly selected facts.
          </p>

          <div className="pt-4 border-t border-gray-200 mt-6">
            <h2 className="text-xl font-semibold text-purple-800 mb-2">
              Why Random Facts?
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Learn something new every day</li>
              <li>Impress your friends with cool trivia</li>
              <li>Satisfy your curiosity</li>
              <li>Have fun while expanding your knowledge</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;