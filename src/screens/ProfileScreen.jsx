import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Edit3, Settings, Film, Mic2, BarChart2, LogOut } from 'lucide-react';

export default function ProfileScreen({ user, updateUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user.name,
    bio: user.bio || 'Looking for someone who laughs at the same jokes I do!',
  });

  const handleSave = () => {
    updateUser(prev => ({ ...prev, ...editData }));
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col min-h-screen pt-6 pb-24 px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <p className="text-gray-400 text-sm">Your comedy identity</p>
        </div>
        <button className="p-2 rounded-full bg-midnight/50 hover:bg-midnight transition-colors">
          <Settings className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-midnight to-midnight/50 rounded-2xl p-6 mb-6 border border-gray-700"
      >
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-laugh-red to-spotlight flex items-center justify-center text-white text-3xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-laugh-red flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          
          <div className="flex-1">
            {isEditing ? (
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                className="bg-midnight border border-gray-600 rounded-lg px-3 py-2 text-white w-full mb-2"
              />
            ) : (
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
            )}
            <p className="text-gray-400">{user.age} years old</p>
          </div>
          
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="p-2 rounded-full bg-laugh-red/20 hover:bg-laugh-red/40 transition-colors"
          >
            {isEditing ? (
              <span className="text-laugh-red text-sm font-medium px-2">Save</span>
            ) : (
              <Edit3 className="w-5 h-5 text-laugh-red" />
            )}
          </button>
        </div>

        <div className="mt-4">
          {isEditing ? (
            <textarea
              value={editData.bio}
              onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
              className="bg-midnight border border-gray-600 rounded-lg px-3 py-2 text-white w-full h-20"
            />
          ) : (
            <p className="text-gray-300">{editData.bio}</p>
          )}
        </div>
      </motion.div>

      {/* Humor Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-midnight/50 rounded-2xl p-6 mb-6 border border-gray-700"
      >
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 className="w-5 h-5 text-spotlight" />
          <h3 className="text-white font-semibold">Your Humor Profile</h3>
        </div>

        <div className="space-y-4">
          {Object.entries(user.humorProfile).map(([key, value]) => (
            <div key={key}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                <span className="text-white">{Math.round(value)}%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-laugh-red to-spotlight rounded-full"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-laugh-red/10 to-spotlight/10 rounded-xl">
          <h4 className="text-white font-medium mb-2">🎭 Your Comedy DNA</h4>
          <p className="text-gray-400 text-sm">
            You enjoy {user.humorProfile.absurd > 60 ? 'absurd and surreal humor' : ''}
            {user.humorProfile.dark > 60 ? 'dark, edgy comedy' : ''}
            {user.humorProfile.intellect > 70 ? ' with intellectual wit' : ''}. 
            Your perfect match shares these sensibilities!
          </p>
        </div>
      </motion.div>

      {/* Favorites */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-midnight/50 rounded-2xl p-4 border border-gray-700"
        >
          <div className="flex items-center gap-2 mb-3">
            <Film className="w-5 h-5 text-spotlight" />
            <h3 className="text-white font-semibold text-sm">Movies</h3>
          </div>
          <p className="text-2xl font-bold text-white">{user.favoriteMovies.length}</p>
          <p className="text-gray-400 text-xs">comedy favorites</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-midnight/50 rounded-2xl p-4 border border-gray-700"
        >
          <div className="flex items-center gap-2 mb-3">
            <Mic2 className="w-5 h-5 text-teal" />
            <h3 className="text-white font-semibold text-sm">Comedians</h3>
          </div>
          <p className="text-2xl font-bold text-white">{user.favoriteComedians.length}</p>
          <p className="text-gray-400 text-xs">stand-up favorites</p>
        </motion.div>
      </div>

      {/* Selected Favorites Preview */}
      {user.favoriteMovies.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <h3 className="text-white font-semibold mb-3">Top Picks</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {user.favoriteMovies.slice(0, 5).map((movie) => (
              <div key={movie.id} className="flex-shrink-0 w-20">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-20 h-28 rounded-lg object-cover mb-1"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/80x112/1D3557/FFB703?text=${movie.title.charAt(0)}`;
                  }}
                />
                <p className="text-gray-400 text-xs truncate">{movie.title}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Settings Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-2"
      >
        {[
          { icon: Settings, label: 'Account Settings', color: 'text-gray-400' },
          { icon: LogOut, label: 'Sign Out', color: 'text-laugh-red' },
        ].map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center gap-4 p-4 bg-midnight/50 rounded-xl hover:bg-midnight transition-colors"
          >
            <item.icon className={`w-5 h-5 ${item.color}`} />
            <span className={`flex-1 text-left ${item.color}`}>{item.label}</span>
          </button>
        ))}
      </motion.div>
    </div>
  );
}