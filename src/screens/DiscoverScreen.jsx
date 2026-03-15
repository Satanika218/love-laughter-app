import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, User, Info } from 'lucide-react';
import ProfileCard from '../components/ProfileCard';

export default function DiscoverScreen({ potentialMatches, currentIndex, onSwipe, user }) {
  const [showMatchAnimation, setShowMatchAnimation] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);
  const [viewingProfile, setViewingProfile] = useState(null);

  const currentProfile = potentialMatches[currentIndex];
  const remainingProfiles = potentialMatches.slice(currentIndex, currentIndex + 3);

  const handleSwipe = (direction) => {
    if (currentProfile) {
      onSwipe(direction, currentProfile);
      
      if (direction === 'right') {
        // Simulate match animation
        setTimeout(() => {
          setShowMatchAnimation(true);
          setMatchedUser(currentProfile);
          setTimeout(() => setShowMatchAnimation(false), 3000);
        }, 500);
      }
    }
  };

  if (potentialMatches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles className="w-16 h-16 text-spotlight mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Finding Your Matches...</h2>
          <p className="text-gray-400">We're analyzing humor compatibility in your area</p>
        </motion.div>
      </div>
    );
  }

  if (currentIndex >= potentialMatches.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-laugh-red to-spotlight flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No More Profiles!</h2>
          <p className="text-gray-400 mb-6">Check back later for new potential matches</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-laugh-red hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-full transition-all"
          >
            Refresh
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pt-6 pb-24 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Discover</h1>
          <p className="text-gray-400 text-sm">Find your comedy match</p>
        </div>
        <div className="flex items-center gap-2 bg-midnight/50 px-4 py-2 rounded-full">
          <Sparkles className="w-5 h-5 text-spotlight" />
          <span className="text-white font-medium">{potentialMatches.length - currentIndex} nearby</span>
        </div>
      </div>

      {/* Match Score Legend */}
      <div className="flex items-center gap-4 mb-4 text-sm">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-laugh-red to-spotlight"></div>
          <span className="text-gray-400">High Match</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-teal"></div>
          <span className="text-gray-400">Humor Compatible</span>
        </div>
      </div>

      {/* Cards Stack */}
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-sm h-[500px]">
          <AnimatePresence>
            {remainingProfiles.reverse().map((profile, index) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                onSwipe={handleSwipe}
                onViewDetails={() => setViewingProfile(profile)}
                isTop={index === remainingProfiles.length - 1}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-6 mt-4">
        <button
          onClick={() => handleSwipe('left')}
          className="w-16 h-16 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-all transform hover:scale-110 shadow-lg"
        >
          <span className="text-3xl">👎</span>
        </button>
        <button
          onClick={() => setViewingProfile(currentProfile)}
          className="w-12 h-12 rounded-full bg-midnight flex items-center justify-center border border-gray-600 hover:border-spotlight transition-all"
        >
          <Info className="w-5 h-5 text-spotlight" />
        </button>
        <button
          onClick={() => handleSwipe('right')}
          className="w-16 h-16 rounded-full bg-laugh-red/20 hover:bg-laugh-red/40 flex items-center justify-center transition-all transform hover:scale-110 shadow-lg border-2 border-laugh-red"
        >
          <span className="text-3xl">❤️</span>
        </button>
      </div>

      {/* Match Animation Overlay */}
      <AnimatePresence>
        {showMatchAnimation && matchedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="text-6xl mb-4"
              >
                🎭
              </motion.div>
              <h2 className="text-4xl font-bold text-white mb-2">It's a Match!</h2>
              <p className="text-xl text-gray-300 mb-6">You and {matchedUser.name} share the same sense of humor</p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowMatchAnimation(false)}
                  className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-full transition-all"
                >
                  Keep Swiping
                </button>
                <button
                  onClick={() => setShowMatchAnimation(false)}
                  className="bg-gradient-to-r from-laugh-red to-spotlight text-white font-semibold py-3 px-6 rounded-full transition-all"
                >
                  <MessageCircle className="w-5 h-5 inline mr-2" />
                  Say Hello
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Details Modal */}
      <AnimatePresence>
        {viewingProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-end justify-center z-50"
            onClick={() => setViewingProfile(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="bg-midnight w-full max-w-lg rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-1 bg-gray-600 rounded-full"></div>
              </div>
              
              <div className="flex items-start gap-4 mb-6">
                <img
                  src={viewingProfile.photos[0]}
                  alt={viewingProfile.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-2xl font-bold text-white">{viewingProfile.name}, {viewingProfile.age}</h3>
                  <p className="text-gray-400">{viewingProfile.distance} miles away</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-gradient-to-r from-laugh-red to-spotlight text-white text-sm font-bold px-3 py-1 rounded-full">
                      {viewingProfile.matchScore}% Match
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 mb-6">{viewingProfile.bio}</p>

              <div className="mb-6">
                <h4 className="text-white font-semibold mb-2">Favorite Comedy Movies</h4>
                <div className="flex flex-wrap gap-2">
                  {viewingProfile.favoriteMovies?.slice(0, 3).map((movie) => (
                    <span key={movie.id} className="bg-spotlight/20 text-spotlight text-sm px-3 py-1 rounded-full">
                      {movie.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-white font-semibold mb-2">Favorite Comedians</h4>
                <div className="flex flex-wrap gap-2">
                  {viewingProfile.favoriteComedians?.slice(0, 3).map((comedian) => (
                    <span key={comedian.id} className="bg-teal/20 text-teal text-sm px-3 py-1 rounded-full">
                      {comedian.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setViewingProfile(null);
                    handleSwipe('left');
                  }}
                  className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-semibold py-3 rounded-full transition-all"
                >
                  Pass
                </button>
                <button
                  onClick={() => {
                    setViewingProfile(null);
                    handleSwipe('right');
                  }}
                  className="flex-1 bg-gradient-to-r from-laugh-red to-spotlight text-white font-semibold py-3 rounded-full transition-all"
                >
                  Like
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}