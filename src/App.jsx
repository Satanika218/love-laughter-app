import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import OnboardingScreen from './screens/OnboardingScreen';
import DiscoverScreen from './screens/DiscoverScreen';
import MatchesScreen from './screens/MatchesScreen';
import ProfileScreen from './screens/ProfileScreen';
import EventsScreen from './screens/EventsScreen';
import Navigation from './components/Navigation';
import { comedyMovies } from './data/comedyMovies';
import { comedians } from './data/comedians';

function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [user, setUser] = useState({
    name: '',
    age: '',
    bio: '',
    photos: [],
    favoriteMovies: [],
    favoriteComedians: [],
    humorProfile: {
      intellect: 50,
      dark: 50,
      absurd: 50,
      physical: 50,
      wordplay: 50,
      observational: 50,
    },
    completedOnboarding: false,
  });
  const [potentialMatches, setPotentialMatches] = useState([]);
  const [matches, setMatches] = useState([]);
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);

  // Generate mock potential matches based on user preferences
  useEffect(() => {
    if (user.completedOnboarding) {
      generateMockMatches();
    }
  }, [user.completedOnboarding]);

  const generateMockMatches = () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Sarah',
        age: 28,
        bio: 'Looking for someone who appreciates a good pun and terrible dad jokes. Will laugh at anything involving animals.',
        photos: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'],
        favoriteMovies: comedyMovies.slice(0, 5),
        favoriteComedians: comedians.slice(0, 4),
        humorProfile: { intellect: 70, dark: 30, absurd: 60, physical: 80, wordplay: 90, observational: 75 },
        matchScore: calculateMatchScore(user),
        distance: 3,
      },
      {
        id: 2,
        name: 'Alex',
        age: 32,
        bio: 'Dry humor enthusiast. Can quote entire episodes of The Office. Seeking fellow connoisseurs of cringe comedy.',
        photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'],
        favoriteMovies: comedyMovies.slice(5, 10),
        favoriteComedians: comedians.slice(4, 8),
        humorProfile: { intellect: 85, dark: 65, absurd: 40, physical: 30, wordplay: 70, observational: 90 },
        matchScore: calculateMatchScore(user) - 5,
        distance: 5,
      },
      {
        id: 3,
        name: 'Jordan',
        age: 26,
        bio: 'Stand-up comedy addict. My ideal date involves a comedy club and way too much laughter. Dark humor welcome.',
        photos: ['https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400'],
        favoriteMovies: comedyMovies.slice(10, 15),
        favoriteComedians: comedians.slice(8, 12),
        humorProfile: { intellect: 60, dark: 85, absurd: 75, physical: 50, wordplay: 40, observational: 65 },
        matchScore: calculateMatchScore(user) - 10,
        distance: 8,
      },
      {
        id: 4,
        name: 'Maya',
        age: 29,
        bio: 'Animation lover, meme connoisseur, professional silly goose. If you know the difference between absurd and random, we\'ll get along.',
        photos: ['https://images.unsplash.com/photo-1524504388940-b1c172266319?w=400'],
        favoriteMovies: comedyMovies.slice(15, 20),
        favoriteComedians: comedians.slice(12, 16),
        humorProfile: { intellect: 55, dark: 20, absurd: 95, physical: 70, wordplay: 60, observational: 50 },
        matchScore: calculateMatchScore(user) - 8,
        distance: 2,
      },
      {
        id: 5,
        name: 'Chris',
        age: 31,
        bio: 'Writer by day, comedy podcast addict by night. Looking for someone to debate the greatest SNL era with.',
        photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'],
        favoriteMovies: comedyMovies.slice(20, 25),
        favoriteComedians: comedians.slice(16, 20),
        humorProfile: { intellect: 90, dark: 55, absurd: 50, physical: 40, wordplay: 85, observational: 80 },
        matchScore: calculateMatchScore(user) - 3,
        distance: 4,
      },
    ];
    setPotentialMatches(mockUsers);
  };

  const calculateMatchScore = (userProfile) => {
    // Base score with some randomness for variety
    const base = 75 + Math.floor(Math.random() * 20);
    return Math.min(99, base);
  };

  const handleOnboardingComplete = (userData) => {
    setUser(prev => ({
      ...prev,
      ...userData,
      completedOnboarding: true,
    }));
    setCurrentScreen('discover');
  };

  const handleSwipe = (direction, profile) => {
    if (direction === 'right') {
      // Check if it's a mutual match (simulated 60% match rate on likes)
      if (Math.random() > 0.4) {
        setMatches(prev => [...prev, { ...profile, matchedAt: new Date() }]);
      }
    }
    setCurrentProfileIndex(prev => prev + 1);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return (
          <OnboardingScreen 
            onComplete={handleOnboardingComplete}
            comedyMovies={comedyMovies}
            comedians={comedians}
          />
        );
      case 'discover':
        return (
          <DiscoverScreen
            potentialMatches={potentialMatches}
            currentIndex={currentProfileIndex}
            onSwipe={handleSwipe}
            user={user}
          />
        );
      case 'matches':
        return <MatchesScreen matches={matches} />;
      case 'events':
        return <EventsScreen />;
      case 'profile':
        return <ProfileScreen user={user} updateUser={setUser} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-midnight via-midnight to-laugh-red/20">
      <AnimatePresence mode="wait">
        {renderScreen()}
      </AnimatePresence>
      
      {user.completedOnboarding && currentScreen !== 'onboarding' && (
        <Navigation 
          currentScreen={currentScreen} 
          setScreen={setCurrentScreen}
          matchCount={matches.length}
        />
      )}
    </div>
  );
}

export default App;