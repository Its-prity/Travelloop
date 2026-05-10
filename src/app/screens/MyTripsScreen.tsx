import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Toolbar from '../components/Toolbar';
import TripCard from '../components/TripCard';
import Footer from '../components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { enhancedTrips } from '../data/enhancedMockData';
import { Calendar, MapPin, TrendingUp } from 'lucide-react';

export default function MyTripsScreen() {
  const ongoingTrips = enhancedTrips.filter((t) => t.status === 'ongoing');
  const upcomingTrips = enhancedTrips.filter((t) => t.status === 'upcoming');
  const completedTrips = enhancedTrips.filter((t) => t.status === 'completed');

  const stats = [
    {
      label: 'Ongoing',
      value: ongoingTrips.length,
      icon: TrendingUp,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      label: 'Upcoming',
      value: upcomingTrips.length,
      icon: Calendar,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      label: 'Completed',
      value: completedTrips.length,
      icon: MapPin,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold text-primary mb-4">My Trips</h1>
          <p className="text-lg text-muted-foreground">
            Manage and track all your travel adventures
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-6 rounded-2xl border border-border"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label} Trips</p>
                  <p className="text-4xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="ongoing" className="w-full">
          <TabsList className="mb-8 h-12 p-1">
            <TabsTrigger value="ongoing" className="px-8">
              Ongoing ({ongoingTrips.length})
            </TabsTrigger>
            <TabsTrigger value="upcoming" className="px-8">
              Upcoming ({upcomingTrips.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="px-8">
              Completed ({completedTrips.length})
            </TabsTrigger>
          </TabsList>

          <Toolbar searchPlaceholder="Search your trips..." />

          <TabsContent value="ongoing" className="mt-6">
            {ongoingTrips.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {ongoingTrips.map((trip, index) => (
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
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🧳</div>
                <p className="text-lg text-muted-foreground">No ongoing trips</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="upcoming" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingTrips.map((trip, index) => (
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
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedTrips.map((trip, index) => (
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
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
