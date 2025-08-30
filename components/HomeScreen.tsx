import React from 'react';
import BottomNavBar from './BottomNavBar';

interface HomeScreenProps {
  onOpenCamera: () => void;
  error: string | null;
  isLoading: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenCamera, error, isLoading }) => {
  return (
    <div className="w-full h-full flex flex-col bg-gray-900">
      <header className="pt-12 px-6">
        <h1 className="text-3xl font-bold text-green-400">AbacaScan</h1>
        <p className="text-gray-400 mt-2">Your AI-powered abaca fiber analyzer.</p>
      </header>
      
      <main className="flex-grow flex flex-col items-center justify-center p-6 text-center">
        {error && (
          <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {isLoading ? (
            <div className="flex flex-col items-center">
                 <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-green-500 mb-6"></div>
                <h2 className="text-2xl font-semibold text-gray-100 animate-pulse">Loading Analysis Model...</h2>
                <p className="text-gray-400 mt-2 max-w-xs">
                    Please wait a moment. This will only happen once.
                </p>
            </div>
        ) : (
            <>
                <img src="https://picsum.photos/seed/abaca/300/200" alt="Abaca Fiber" className="rounded-lg shadow-2xl mb-8 opacity-70" />
                <h2 className="text-2xl font-semibold text-gray-100">Ready to Scan?</h2>
                <p className="text-gray-400 mt-2 max-w-xs">
                Tap the camera icon below to capture or upload an image of abaca fiber for instant analysis.
                </p>
            </>
        )}
      </main>

      <BottomNavBar onOpenCamera={onOpenCamera} disabled={isLoading} />
    </div>
  );
};

export default HomeScreen;