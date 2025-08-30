import React from 'react';
import { AbacaResult } from '../types';

interface ResultsScreenProps {
  result: AbacaResult;
  onReset: () => void;
  imageSrc: string;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ result, onReset, imageSrc }) => {
  return (
    <div className="w-full h-full flex flex-col bg-gray-900">
      <div className="flex-grow overflow-y-auto p-6">
        <header className="flex-shrink-0">
          <h1 className="text-3xl font-bold text-green-400">Analysis Complete</h1>
          <p className="text-gray-400 mt-1">Here are the results of your scan.</p>
        </header>
        
        <div className="flex-shrink-0 my-6">
          <img 
            src={`data:image/jpeg;base64,${imageSrc}`} 
            alt="Scanned Abaca Fiber" 
            className="w-full h-auto max-h-48 object-cover rounded-lg border-2 border-gray-700 shadow-lg" 
          />
        </div>

        <main className="flex-grow space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Grade</h2>
              <p className="text-4xl font-bold text-white mt-1">{result.grade}</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Confidence</h2>
              <p className="text-4xl font-bold text-white mt-1">{result.confidence}</p>
            </div>
          </div>


          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Description</h2>
            <p className="text-gray-300 mt-2 text-base leading-relaxed">{result.description}</p>
          </div>

          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Estimated Price</h2>
            <p className="text-2xl font-semibold text-white mt-1">{result.price} / kg</p>
          </div>

          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Common Uses</h2>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {result.uses.map((use, index) => (
                <li key={index} className="text-gray-300">{use}</li>
              ))}
            </ul>
          </div>
        </main>
      </div>

      <footer className="flex-shrink-0 p-6 border-t border-gray-800 bg-gray-900">
        <button
          onClick={onReset}
          className="w-full bg-green-500 text-white font-bold py-4 rounded-lg hover:bg-green-600 transition-colors duration-300"
        >
          Scan Another
        </button>
      </footer>
    </div>
  );
};

export default ResultsScreen;