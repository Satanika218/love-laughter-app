import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
import { MapPin, Star, Info } from 'lucide-react';

export default function ProfileCard({ profile, onSwipe, onViewDetails, isTop }) {
  const controls = useAnimation();
  const x = useMotionValue(0);
  
  const rotate = useTransform(x, [-300, 0, 300], [-25, 0, 25]);
  const likeOpacity = useTransform(x, [0, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-150, 0], [1, 0]);

  const handleDragEnd = (event, info) => {
    const swipeThreshold = 100;
    const swipeDirection = info.offset.x;

    if (swipeDirection > swipeThreshold) {
      controls.start({
        x: 500,
        opacity: 0,
        transition: { duration: 0.3 }
      }).then(() => onSwipe('right'));
    } else if (swipeDirection < -swipeThreshold) {
      controls.start({
        x: -500,
        opacity: 0,
        transition: { duration: 0.3 }
      }).then(() => onSwipe('left'));
    } else {
      controls.start({ x: 0, y: 0, rotate: 0 });
    }
  };

  if (!isTop) {
    return (
      <motion.div
        className="absolute inset-0 bg-midnight rounded-2xl overflow-hidden shadow-2xl"
        style={{
          scale: 0.95,
          y: 10,
        }}
      >
        {renderContent(profile, false)}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 bg-midnight rounded-2xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing"
      style={{
        x,
        rotate,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={controls}
      whileTap={{ scale: 1.02 }}
    >
      {/* LIKE Stamp */}
      <motion.div
        className="absolute top-20 left-8 z-20 border-4 border-teal rounded-xl px-4 py-2 rotate-[-15deg]"
        style={{ opacity: likeOpacity }}
      >
        <span className="text-teal font-bold text-3xl">LIKE</span>
      </motion.div>

      {/* NOPE Stamp */}
      <motion.div
        className="absolute top-20 right-8 z-20 border-4 border-laugh-red rounded-xl px-4 py-2 rotate-[15deg]"
        style={{ opacity: nopeOpacity }}
      >
        <span className="text-laugh-red font-bold text-3xl">NOPE</span>
      </motion.div>

      {renderContent(profile, true, onViewDetails)}
    </motion.div>
  );
}

function renderContent(profile, isTop, onViewDetails) {
  return (
    <div className="h-full flex flex-col relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={profile.photos[0]}
          alt={profile.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/400x600/1D3557/E63946?text=${profile.name}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />
      </div>

      {/* Match Score Badge */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-gradient-to-r from-laugh-red to-spotlight text-white font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1">
          <Star className="w-4 h-4 fill-white" />
          {profile.matchScore}% Match
        </div>
      </div>

      {/* Info Button */}
      {isTop && (
        <button
          onClick={onViewDetails}
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <Info className="w-5 h-5 text-white" />
        </button>
      )}

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        <div className="mb-4">
          <h2 className="text-3xl font-bold text-white">
            {profile.name}, {profile.age}
          </h2>
          <div className="flex items-center gap-2 text-gray-300 mt-1">
            <MapPin className="w-4 h-4" />
            <span>{profile.distance} miles away</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">{profile.bio}</p>

        {/* Humor Compatibility Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Humor Compatibility</span>
            <span>{profile.matchScore}%</span>
          </div>
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${profile.matchScore}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-laugh-red to-spotlight rounded-full"
            />
          </div>
        </div>

        {/* Favorite Tags */}
        <div className="flex flex-wrap gap-2">
          {profile.favoriteMovies?.slice(0, 2).map((movie) => (
            <span
              key={movie.id}
              className="bg-spotlight/20 text-spotlight text-xs px-3 py-1 rounded-full"
            >
              🎬 {movie.title}
            </span>
          ))}
          {profile.favoriteComedians?.slice(0, 1).map((comedian) => (
            <span
              key={comedian.id}
              className="bg-teal/20 text-teal text-xs px-3 py-1 rounded-full"
            >
              🎤 {comedian.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}