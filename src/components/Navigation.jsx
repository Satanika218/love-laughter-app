import { motion } from 'framer-motion';
import { Compass, MessageCircle, Calendar, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'matches', label: 'Matches', icon: MessageCircle },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Navigation({ currentScreen, setScreen, matchCount }) {
  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-midnight/95 backdrop-blur-lg border-t border-gray-800 z-40"
    >
      <div className="max-w-lg mx-auto px-6">
        <div className="flex justify-around items-center py-3">
          {NAV_ITEMS.map((item) => {
            const isActive = currentScreen === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => setScreen(item.id)}
                className={`relative flex flex-col items-center py-2 px-4 transition-all ${
                  isActive ? 'scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -top-3 w-12 h-1 bg-laugh-red rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 transition-colors ${
                      isActive ? 'text-laugh-red' : 'text-gray-400'
                    }`}
                  />
                  
                  {/* Notification badge for matches */}
                  {item.id === 'matches' && matchCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-laugh-red rounded-full text-white text-xs flex items-center justify-center"
                    >
                      {matchCount}
                    </motion.span>
                  )}
                </div>
                
                <span
                  className={`text-xs mt-1 transition-colors ${
                    isActive ? 'text-laugh-red font-medium' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Safe area spacer for iOS */}
      <div className="h-safe-area-inset-bottom" />
    </motion.nav>
  );
}