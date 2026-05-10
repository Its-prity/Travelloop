import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Toolbar from '../components/Toolbar';
import TripCard from '../components/TripCard';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { enhancedTrips } from '../data/enhancedMockData';
import { featuredDestinations } from '../data/destinations';
import { Plus, TrendingUp, MapPin, Star, ArrowRight } from 'lucide-react';

export default function DashboardScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Enhanced Hero Banner */}
      <div
        className="relative h-[500px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4 max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-4"
          >
            <Badge className="bg-accent/90 text-primary border-none px-4 py-1.5 text-sm font-medium">
              <TrendingUp className="w-4 h-4 mr-1" />
              Over 50,000 trips planned this year
            </Badge>
          </motion.div>

          <h1 className="text-6xl md:text-7xl mb-4 font-bold">
            Where to next?
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Discover amazing destinations, plan perfect itineraries, and create unforgettable memories
          </p>

          {/* Enhanced Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search destinations, activities, or experiences..."
                className="w-full h-16 px-6 pr-16 rounded-2xl bg-white/95 backdrop-blur-sm text-foreground placeholder:text-muted-foreground text-lg shadow-2xl"
                onFocus={() => navigate('/search')}
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-white rounded-xl px-6 h-10 transition-all group-hover:px-8">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </button>
            </div>

            {/* Quick Search Tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {['Beach', 'Adventure', 'Culture', 'Food', 'Budget-friendly'].map((tag) => (
                <button
                  key={tag}
                  className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm hover:bg-white/30 transition-colors border border-white/30"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Animated overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Toolbar */}
        <Toolbar searchPlaceholder="Filter destinations..." />

        {/* Top Destinations Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">Trending Destinations</h2>
              <p className="text-muted-foreground">Explore the world's most sought-after places</p>
            </div>
            <Button variant="ghost" onClick={() => navigate('/search')} className="text-primary group">
              View All
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.slice(0, 8).map((dest, index) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
                onClick={() => navigate('/search')}
              >
                <div
                  className="h-80 rounded-2xl overflow-hidden mb-4 relative"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Destination Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm opacity-90">{dest.country}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span>{dest.rating}</span>
                      </div>
                      <span className="opacity-75">from ${dest.averageBudget}</span>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Your Trips Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">Your Trips</h2>
              <p className="text-muted-foreground">Continue planning your adventures</p>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate('/my-trips')}
              className="text-primary group"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {enhancedTrips.slice(0, 3).map((trip, index) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <TripCard trip={trip} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Traveloop */}
        <section className="mb-16 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-12">
          <h2 className="text-4xl font-bold text-center text-primary mb-12">
            Why Travelers Love Traveloop
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Smart Planning',
                description: 'AI-powered itineraries that adapt to your preferences and budget',
              },
              {
                icon: '💰',
                title: 'Budget Tracking',
                description: 'Real-time expense tracking and smart savings recommendations',
              },
              {
                icon: '🌍',
                title: 'Global Community',
                description: 'Connect with fellow travelers and get insider tips',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Action Button - Positioned above Loop bot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
      >
        <Button
          onClick={() => navigate('/create-trip')}
          className="fixed bottom-24 right-6 h-14 px-6 bg-accent text-foreground hover:bg-accent/90 shadow-2xl z-40 group"
          style={{ borderRadius: 'var(--radius-pill)' }}
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" />
          Plan a Trip
        </Button>
      </motion.div>

      <Footer />
    </div>
  );
}
