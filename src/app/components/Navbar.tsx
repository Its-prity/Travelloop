import { Link, useNavigate } from 'react-router';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { mockUser } from '../data/mockData';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center shrink-0 min-w-0">
          <img
            src="/traveloop-logo.png"
            alt="Traveloop Logo"
            className="h-12 w-auto sm:h-14 object-contain shrink-0"
            decoding="async"
          />
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/dashboard" className="text-sm hover:text-primary transition-colors">
            Discover
          </Link>
          <Link to="/my-trips" className="text-sm hover:text-primary transition-colors">
            My Trips
          </Link>
          <Link to="/community" className="text-sm hover:text-primary transition-colors">
            Community
          </Link>
          <Link to="/profile" className="text-sm hover:text-primary transition-colors">
            Profile
          </Link>
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-4">
          <Button
            onClick={() => navigate('/create-trip')}
            className="bg-accent text-foreground hover:bg-accent/90"
          >
            + Plan Trip
          </Button>
          <Avatar className="cursor-pointer" onClick={() => navigate('/profile')}>
            <AvatarImage src={mockUser.avatar} alt={mockUser.firstName} />
            <AvatarFallback>{mockUser.firstName[0]}{mockUser.lastName[0]}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  );
}
