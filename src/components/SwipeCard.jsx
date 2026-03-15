import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';

export default function SwipeCard({ item, onSwipe, isTop, type }) {
  const cardRef = useRef(null);
  const [exitDirection, setExitDirection] = useState(null);
  const controls = useAnimation();
  
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-30, 0, 30]);
  const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0.5, 1, 1, 1, 0.5]);
  
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (event, info) => {
    const swipeThreshold = 100;
    const swipeDirection = info.offset.x;

    if (swipeDirection > swipeThreshold) {
      setExitDirection('right');
      onSwipe('right');
    } else if (swipeDirection < -swipeThreshold) {
      setExitDirection('left');
      onSwipe('left');
    } else {
      controls.start({ x: 0, y: 0, rotate: 0 });
    }
  };

  const handleButtonClick = (direction) => {
    setExitDirection(direction);
    controls.start({
      x: direction === 'right' ? 500 : -500,
      transition: { duration: 0.3 }
    }).then(() => {
      onSwipe(direction);
    });
  };

  if (!isTop) {
    return (
      <motion.div
        className="absolute inset-0 bg-stage-white rounded-2xl shadow-2xl overflow-hidden"
        style={{
          scale: 0.95,
          y: 10,
        }}
      >
        {type === 'movie' ? renderMovieContent(item) : renderComedianContent(item)}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      className="absolute inset-0 bg-stage-white rounded-2xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing"
      style={{
        x,
        rotate,
        opacity,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={controls}
      whileTap={{ scale: 1.02 }}
    >
      {/* LIKE Stamp */}
      <motion.div
        className="absolute top-8 left-6 z-10 border-4 border-teal rounded-lg px-3 py-1 rotate-[-20deg]"
        style={{ opacity: likeOpacity }}
      >
        <span className="text-teal font-bold text-2xl">LIKE</span>
      </motion.div>

      {/* NOPE Stamp */}
      <motion.div
        className="absolute top-8 right-6 z-10 border-4 border-laugh-red rounded-lg px-3 py-1 rotate-[20deg]"
        style={{ opacity: nopeOpacity }}
      >
        <span className="text-laugh-red font-bold text-2xl">NOPE</span>
      </motion.div>

      {type === 'movie' ? renderMovieContent(item) : renderComedianContent(item)}
    </motion.div>
  );
}

function renderMovieContent(movie) {
  return (
    <div className="h-full flex flex-col">
      <div className="relative h-3/4">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450/1D3557/FFB703?text=' + encodeURIComponent(movie.title);
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-2xl font-bold">{movie.title}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span>{movie.year}</span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-spotlight fill-spotlight" />
              <span>{movie.rating}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 p-4">
        <div className="flex flex-wrap gap-2">
          {movie.style?.map((tag, index) => (
            <span
              key={index}
              className="bg-midnight/10 text-midnight text-sm px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function renderComedianContent(comedian) {
  return (
    <div className="h-full flex flex-col">
      <div className="relative h-3/4">
        <img
          src={comedian.photo}
          alt={comedian.name}
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450/1D3557/2A9D8F?text=' + encodeURIComponent(comedian.name);
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-2xl font-bold">{comedian.name}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MapPin className="w-4 h-4" />
            <span>{comedian.nationality}</span>
            <span>•</span>
            <span>{comedian.specials} Specials</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 p-4">
        <div className="flex flex-wrap gap-2">
          {comedian.style?.map((tag, index) => (
            <span
              key={index}
              className="bg-teal/10 text-teal text-sm px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}