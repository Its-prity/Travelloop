import { useState } from 'react';
import Navbar from '../components/Navbar';
import TripCard from '../components/TripCard';
import Footer from '../components/Footer';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { mockUser, mockTrips } from '../data/mockData';
import { Mail, Phone, MapPin, Edit } from 'lucide-react';

export default function ProfileScreen() {
  const [user] = useState(mockUser);
  const preplannedTrips = mockTrips.filter((t) => t.status === 'upcoming');
  const previousTrips = mockTrips.filter((t) => t.status === 'completed');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - User Info */}
          <div className="lg:col-span-1">
            <div
              className="bg-card p-6 sticky top-24"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="text-center mb-6">
                <div className="relative inline-block group">
                  <Avatar className="w-32 h-32 mx-auto">
                    <AvatarImage src={user.avatar} alt={user.firstName} />
                    <AvatarFallback>
                      {user.firstName[0]}
                      {user.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Edit className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              <h2 className="text-2xl text-center mb-1">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-sm text-muted-foreground text-center mb-6">Travel Enthusiast</p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{user.email}</span>
                  <Edit className="w-4 h-4 text-muted-foreground ml-auto cursor-pointer hover:text-primary" />
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{user.phone}</span>
                  <Edit className="w-4 h-4 text-muted-foreground ml-auto cursor-pointer hover:text-primary" />
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>
                    {user.city}, {user.country}
                  </span>
                  <Edit className="w-4 h-4 text-muted-foreground ml-auto cursor-pointer hover:text-primary" />
                </div>
              </div>

              <Button variant="outline" className="w-full mt-6">
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Right Panel - Trips */}
          <div className="lg:col-span-2 space-y-8">
            {/* Preplanned Trips */}
            <section>
              <h2 className="text-3xl mb-6">Preplanned Trips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {preplannedTrips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            </section>

            {/* Previous Trips */}
            <section>
              <h2 className="text-3xl mb-6">Previous Trips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {previousTrips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
