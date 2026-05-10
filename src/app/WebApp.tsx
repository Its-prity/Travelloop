import { BrowserRouter, Routes, Route, Navigate } from 'react-router';

// Screen imports
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DashboardScreen from './screens/DashboardScreen';
import CreateTripScreen from './screens/CreateTripScreen';
import BuildItineraryScreen from './screens/BuildItineraryScreen';
import MyTripsScreen from './screens/MyTripsScreen';
import ProfileScreen from './screens/ProfileScreen';
import SearchScreen from './screens/SearchScreen';
import ItineraryViewScreen from './screens/ItineraryViewScreen';
import CommunityScreen from './screens/CommunityScreen';
import PackingChecklistScreen from './screens/PackingChecklistScreen';
import TripNotesScreen from './screens/TripNotesScreen';
import InvoiceScreen from './screens/InvoiceScreen';
import AdminScreen from './screens/AdminScreen';

// Components
import LoopBot from './components/LoopBot';

export default function WebApp() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />

        {/* Main application */}
        <Route path="/dashboard" element={<DashboardScreen />} />
        <Route path="/create-trip" element={<CreateTripScreen />} />
        <Route path="/build-itinerary" element={<BuildItineraryScreen />} />
        <Route path="/my-trips" element={<MyTripsScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/search" element={<SearchScreen />} />
        <Route path="/community" element={<CommunityScreen />} />

        {/* Trip-specific */}
        <Route path="/trips/:id/itinerary" element={<ItineraryViewScreen />} />
        <Route path="/trips/:id/checklist" element={<PackingChecklistScreen />} />
        <Route path="/trips/:id/notes" element={<TripNotesScreen />} />
        <Route path="/trips/:id/invoice" element={<InvoiceScreen />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminScreen />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* AI travel companion — available on all pages */}
      <LoopBot />
    </BrowserRouter>
  );
}
