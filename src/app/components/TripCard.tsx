import { Trip } from '../types';
import { Badge } from './ui/badge';
import { Calendar, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';

interface TripCardProps {
  trip: Trip;
}

export default function TripCard({ trip }: TripCardProps) {
  const navigate = useNavigate();

  const statusColors = {
    ongoing: 'bg-accent text-accent-foreground',
    upcoming: 'bg-success text-success-foreground',
    completed: 'bg-muted text-muted-foreground',
  };

  return (
    <div
      onClick={() => navigate(`/trips/${trip.id}/itinerary`)}
      className="bg-card rounded-[16px] overflow-hidden cursor-pointer transition-all hover:shadow-lg"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Hero Image */}
      <div className="h-40 w-full overflow-hidden bg-muted">
        <img
          src={trip.image}
          alt={trip.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground">{trip.name}</h3>
          <Badge className={statusColors[trip.status]} style={{ borderRadius: 'var(--radius-pill)' }}>
            {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
          </Badge>
        </div>

        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{trip.destination}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>
              {new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </div>

        {trip.status === 'ongoing' && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Budget</span>
              <span className="font-medium">${trip.budget.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-muted-foreground">Spent</span>
              <span className="font-medium text-accent">${trip.spent.toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
