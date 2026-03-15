import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Heart, Film, Mic2, Sparkles } from 'lucide-react';
import SwipeCard from '../components/SwipeCard';

const ONBOARDING_STEPS = {
  WELCOME: 'welcome',
  NAME: 'name',
  MOVIES: 'movies',
  COMEDIANS: 'comedians',
  COMPLETE: 'complete',
};

export default function OnboardingScreen({ onComplete, comedyMovies, comedians }) {
  const [step, setStep] = useState(ONBOARDING_STEPS.WELCOME);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [selectedMovies, setSelectedMovies] = useState([]);
  const [selectedComedians, setSelectedComedians] = useState([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(null);

  const handleMovieSwipe = (direction, movie) => {
    if (direction === 'right') {
      setSelectedMovies(prev => [...prev, movie]);
    }
    setSwipeDirection(direction);
    setTimeout(() => {
      setCurrentCardIndex(prev => prev + 1);
      setSwipeDirection(null);
    }, 300);
  };

  const handleComedianSwipe = (direction, comedian) => {
    if (direction === 'right') {
      setSelectedComedians(prev => [...prev, comedian]);
    }
    setSwipeDirection(direction);
    setTimeout(() => {
      setCurrentCardIndex(prev => prev + 1);
      setSwipeDirection(null);
    }, 300);
  };

  const handleComplete = () => {
    const humorProfile = calculateHumorProfile(selectedMovies, selectedComedians);
    onComplete({
      name,
      age: parseInt(age),
      favoriteMovies: selectedMovies,
      favoriteComedians: selectedComedians,
      humorProfile,
    });
  };

  const calculateHumorProfile = (movies, comedians) => {
    const profile = {
      intellect: 50,
      dark: 50,
      absurd: 50,
      physical: 50,
      wordplay: 50,
      observational: 50,
    };

    // Average the dimensions from selected items
    const allItems = [...movies, ...comedians];
    if (allItems.length > 0) {
      allItems.forEach(item => {
        if (item.dimensions) {
          Object.keys(item.dimensions).forEach(key => {
            profile[key] = (profile[key] + item.dimensions[key]) / 2;
          });
        }
      });
    }

    return profile;
  };

  const renderWelcomeStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.8 }}
        className="mb-8"
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-laugh-red to-spotlight flex items-center justify-center">
          <Heart className="w-16 h-16 text-white" fill="white" />
        </div>
      </motion.div>
      
      <h1 className="text-5xl font-bold text-white mb-4">
        Love <span className="text-laugh-red">Laughter</span>
      </h1>
      
      <p className="text-xl text-gray-300 mb-2">Where humor connects hearts</p>
      <p className="text-gray-400 mb-8 max-w-md">
        Find your perfect match based on what makes you laugh. 
        Because the best relationships start with a shared sense of humor.
      </p>
      
      <button
        onClick={() => setStep(ONBOARDING_STEPS.NAME)}
        className="bg-laugh-red hover:bg-red-600 text-white font-semibold py-4 px-8 rounded-full flex items-center gap-2 transition-all transform hover:scale-105"
      >
        Get Started <ChevronRight className="w-5 h-5" />
      </button>
    </motion.div>
  );

  const renderNameStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="flex flex-col items-center justify-center min-h-screen px-6"
    >
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-bold text-white mb-2">Let's get to know you</h2>
        <p className="text-gray-400 mb-8">First, tell us a bit about yourself</p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-midnight/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-laugh-red transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">Your Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              min="18"
              max="100"
              className="w-full bg-midnight/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-laugh-red transition-colors"
            />
          </div>
        </div>
        
        <button
          onClick={() => {
            setCurrentCardIndex(0);
            setStep(ONBOARDING_STEPS.MOVIES);
          }}
          disabled={!name || !age || parseInt(age) < 18}
          className="w-full mt-8 bg-laugh-red hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-full flex items-center justify-center gap-2 transition-all"
        >
          Continue <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );

  const renderMoviesStep = () => {
    const remainingCards = comedyMovies.slice(currentCardIndex, currentCardIndex + 3);
    const progress = (currentCardIndex / comedyMovies.length) * 100;
    
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col min-h-screen pt-12 pb-6 px-4"
      >
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Film className="w-6 h-6 text-spotlight" />
            <h2 className="text-2xl font-bold text-white">Comedy Movies</h2>
          </div>
          <p className="text-gray-400">Swipe right on movies you love</p>
          
          <div className="mt-4 w-full bg-midnight/50 rounded-full h-2">
            <motion.div
              className="bg-spotlight h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-500 text-sm mt-1">{currentCardIndex} / {comedyMovies.length}</p>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          {currentCardIndex < comedyMovies.length ? (
            <div className="relative w-full max-w-sm h-[450px]">
              <AnimatePresence>
                {remainingCards.reverse().map((movie, index) => (
                  <SwipeCard
                    key={movie.id}
                    item={movie}
                    onSwipe={(dir) => handleMovieSwipe(dir, movie)}
                    isTop={index === remainingCards.length - 1}
                    type="movie"
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <Sparkles className="w-16 h-16 text-spotlight mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedMovies.length} Movies Selected!
              </h3>
              <p className="text-gray-400 mb-6">Now let's find your favorite comedians</p>
              <button
                onClick={() => {
                  setCurrentCardIndex(0);
                  setStep(ONBOARDING_STEPS.COMEDIANS);
                }}
                className="bg-laugh-red hover:bg-red-600 text-white font-semibold py-4 px-8 rounded-full transition-all"
              >
                Continue to Comedians
              </button>
            </motion.div>
          )}
        </div>
        
        {currentCardIndex < comedyMovies.length && (
          <div className="flex justify-center gap-4 mt-4">
            <button
              onClick={() => handleMovieSwipe('left', comedyMovies[currentCardIndex])}
              className="w-16 h-16 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-colors"
            >
              <span className="text-3xl">👎</span>
            </button>
            <button
              onClick={() => handleMovieSwipe('right', comedyMovies[currentCardIndex])}
              className="w-16 h-16 rounded-full bg-laugh-red/20 hover:bg-laugh-red/40 flex items-center justify-center transition-colors border-2 border-laugh-red"
            >
              <span className="text-3xl">❤️</span>
            </button>
          </div>
        )}
      </motion.div>
    );
  };

  const renderComediansStep = () => {
    const remainingCards = comedians.slice(currentCardIndex, currentCardIndex + 3);
    const progress = (currentCardIndex / comedians.length) * 100;
    
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col min-h-screen pt-12 pb-6 px-4"
      >
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Mic2 className="w-6 h-6 text-teal" />
            <h2 className="text-2xl font-bold text-white">Stand-Up Comedians</h2>
          </div>
          <p className="text-gray-400">Swipe right on comedians you enjoy</p>
          
          <div className="mt-4 w-full bg-midnight/50 rounded-full h-2">
            <motion.div
              className="bg-teal h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-500 text-sm mt-1">{currentCardIndex} / {comedians.length}</p>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          {currentCardIndex < comedians.length ? (
            <div className="relative w-full max-w-sm h-[450px]">
              <AnimatePresence>
                {remainingCards.reverse().map((comedian, index) => (
                  <SwipeCard
                    key={comedian.id}
                    item={comedian}
                    onSwipe={(dir) => handleComedianSwipe(dir, comedian)}
                    isTop={index === remainingCards.length - 1}
                    type="comedian"
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <Sparkles className="w-16 h-16 text-teal mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedComedians.length} Comedians Selected!
              </h3>
              <p className="text-gray-400 mb-6">Ready to find your comedy soulmate?</p>
              <button
                onClick={handleComplete}
                className="bg-gradient-to-r from-laugh-red to-spotlight hover:from-red-600 hover:to-yellow-500 text-white font-semibold py-4 px-8 rounded-full transition-all transform hover:scale-105"
              >
                Find My Matches
              </button>
            </motion.div>
          )}
        </div>
        
        {currentCardIndex < comedians.length && (
          <div className="flex justify-center gap-4 mt-4">
            <button
              onClick={() => handleComedianSwipe('left', comedians[currentCardIndex])}
              className="w-16 h-16 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-colors"
            >
              <span className="text-3xl">👎</span>
            </button>
            <button
              onClick={() => handleComedianSwipe('right', comedians[currentCardIndex])}
              className="w-16 h-16 rounded-full bg-teal/20 hover:bg-teal/40 flex items-center justify-center transition-colors border-2 border-teal"
            >
              <span className="text-3xl">❤️</span>
            </button>
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {step === ONBOARDING_STEPS.WELCOME && renderWelcomeStep()}
      {step === ONBOARDING_STEPS.NAME && renderNameStep()}
      {step === ONBOARDING_STEPS.MOVIES && renderMoviesStep()}
      {step === ONBOARDING_STEPS.COMEDIANS && renderComediansStep()}
    </AnimatePresence>
  );
}