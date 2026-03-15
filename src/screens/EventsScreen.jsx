import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Ticket } from 'lucide-react';

const EVENTS = [
  {
    id: 1,
    title: "Comedy Night at The Laugh Factory",
    date: "Saturday, March 22",
    time: "8:00 PM",
    venue: "The Laugh Factory",
    address: "8001 Sunset Blvd, Los Angeles",
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=400",
    attendees: 24,
    price: "$25",
    comedians: ["Dave Attell", "Natasha Leggero"],
  },
  {
    id: 2,
    title: "Improv Showcase Night",
    date: "Friday, March 28",
    time: "7:30 PM",
    venue: "Upright Citizens Brigade",
    address: "5919 Franklin Ave, Los Angeles",
    image: "https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=400",
    attendees: 18,
    price: "$15",
    comedians: ["Various Improv Teams"],
  },
  {
    id: 3,
    title: "Stand-Up Open Mic",
    date: "Wednesday, March 19",
    time: "9:00 PM",
    venue: "The Comedy Store",
    address: "8433 Sunset Blvd, West Hollywood",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
    attendees: 45,
    price: "Free",
    comedians: ["Open Mic Night"],
  },
  {
    id: 4,
    title: "Love Laughter Singles Night",
    date: "Thursday, March 27",
    time: "7:00 PM",
    venue: "The Ha Ha Cafe",
    address: "4744 Lankershim Blvd, North Hollywood",
    image: "https://images.unsplash.com/photo-1496024840928-4c417adf211d?w=400",
    attendees: 32,
    price: "$20",
    comedians: ["Special Match Event"],
    isSinglesEvent: true,
  },
];

export default function EventsScreen() {
  return (
    <div className="flex flex-col min-h-screen pt-6 pb-24 px-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Comedy Events</h1>
        <p className="text-gray-400 text-sm">Meet your match at a show</p>
      </div>

      {/* Featured Event */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600"
            alt="Featured Event"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-laugh-red text-white text-xs font-bold px-2 py-1 rounded-full">
                FEATURED
              </span>
              <span className="bg-spotlight/20 text-spotlight text-xs font-bold px-2 py-1 rounded-full">
                SINGLES NIGHT
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Love Laughter Singles Night</h3>
            <p className="text-gray-300 text-sm">Meet fellow comedy lovers in person!</p>
          </div>
        </div>
      </motion.div>

      {/* Events List */}
      <div className="space-y-4">
        {EVENTS.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-midnight/50 rounded-xl overflow-hidden border border-gray-700 hover:border-laugh-red/50 transition-colors"
          >
            <div className="flex">
              <img
                src={event.image}
                alt={event.title}
                className="w-24 h-24 object-cover"
              />
              <div className="flex-1 p-3">
                <h3 className="text-white font-semibold text-sm mb-1">{event.title}</h3>
                <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                  <Calendar className="w-3 h-3" />
                  <span>{event.date} • {event.time}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <MapPin className="w-3 h-3" />
                  <span>{event.venue}</span>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between p-3">
                <span className="text-laugh-red font-bold text-sm">{event.price}</span>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <Users className="w-3 h-3" />
                  <span>{event.attendees}</span>
                </div>
              </div>
            </div>
            
            {event.isSinglesEvent && (
              <div className="px-3 pb-3">
                <div className="bg-gradient-to-r from-laugh-red/20 to-spotlight/20 rounded-lg p-2 flex items-center justify-between">
                  <span className="text-xs text-gray-300">
                    🎭 {event.attendees} comedy lovers attending
                  </span>
                  <button className="bg-laugh-red hover:bg-red-600 text-white text-xs font-semibold py-1 px-3 rounded-full transition-colors">
                    RSVP
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Filter Chips */}
      <div className="mt-6">
        <h2 className="text-white font-semibold mb-3">Filter Events</h2>
        <div className="flex flex-wrap gap-2">
          {['All Events', 'Singles Events', 'Stand-Up', 'Improv', 'Open Mic', 'Near Me'].map((filter, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                index === 0
                  ? 'bg-laugh-red text-white'
                  : 'bg-midnight/50 text-gray-300 hover:bg-midnight border border-gray-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}