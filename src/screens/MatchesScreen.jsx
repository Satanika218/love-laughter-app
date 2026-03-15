import { motion } from 'framer-motion';
import { MessageCircle, Heart, User } from 'lucide-react';

export default function MatchesScreen({ matches }) {
  const recentMatches = matches.slice(-10).reverse();

  return (
    <div className="flex flex-col min-h-screen pt-6 pb-24 px-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Matches</h1>
        <p className="text-gray-400 text-sm">Your comedy connections</p>
      </div>

      {matches.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center text-center"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-laugh-red to-spotlight flex items-center justify-center mb-4">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">No Matches Yet</h2>
          <p className="text-gray-400 max-w-xs">
            Keep swiping! When someone likes you back, you'll see them here.
          </p>
        </motion.div>
      ) : (
        <>
          {/* New Matches */}
          <div className="mb-6">
            <h2 className="text-white font-semibold mb-3">New Matches</h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {recentMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative">
                    <img
                      src={match.photos[0]}
                      alt={match.name}
                      className="w-20 h-20 rounded-full object-cover border-2 border-laugh-red"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-teal flex items-center justify-center">
                      <span className="text-xs">🎭</span>
                    </div>
                  </div>
                  <span className="text-white text-sm mt-2">{match.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Messages List */}
          <div>
            <h2 className="text-white font-semibold mb-3">Messages</h2>
            <div className="space-y-3">
              {recentMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-midnight/50 p-4 rounded-xl hover:bg-midnight/70 transition-colors cursor-pointer"
                >
                  <img
                    src={match.photos[0]}
                    alt={match.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-semibold">{match.name}</h3>
                      <span className="text-gray-500 text-xs">Just matched!</span>
                    </div>
                    <p className="text-gray-400 text-sm truncate">
                      Say hello with a joke! 😄
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-spotlight">
                        {match.matchScore}% humor match
                      </span>
                    </div>
                  </div>
                  <MessageCircle className="w-6 h-6 text-laugh-red" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Conversation Starters */}
          <div className="mt-6">
            <h2 className="text-white font-semibold mb-3">Comedy Conversation Starters</h2>
            <div className="grid grid-cols-1 gap-2">
              {[
                "What's the funniest movie you've seen lately?",
                "If you could have dinner with any comedian, who would it be?",
                "Tell me your best bad joke!",
                "What's your go-to comfort comedy show?",
              ].map((starter, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-midnight to-laugh-red/20 p-4 rounded-xl text-left text-gray-300 text-sm border border-gray-700 hover:border-laugh-red transition-colors"
                >
                  💬 {starter}
                </motion.button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}