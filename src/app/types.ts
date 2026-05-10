// Traveloop Type Definitions

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  avatar?: string;
  additionalInfo?: string;
  role: 'user' | 'admin';
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'ongoing' | 'upcoming' | 'completed';
  image?: string;
  sections: TripSection[];
  budget: number;
  spent: number;
}

export interface TripSection {
  id: string;
  tripId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  budget: number;
}

export interface Activity {
  id: string;
  name: string;
  type: string;
  description: string;
  location: string;
  rating: number;
  price: number;
  image?: string;
}

export interface Itinerary {
  id: string;
  tripId: string;
  days: ItineraryDay[];
}

export interface ItineraryDay {
  date: string;
  activities: ItineraryActivity[];
  totalExpense: number;
}

export interface ItineraryActivity {
  time: string;
  name: string;
  physicalActivity: 'low' | 'medium' | 'high';
  expense: number;
}

export interface ChecklistItem {
  id: string;
  category: 'Documents' | 'Clothing' | 'Electronics' | 'Other';
  name: string;
  packed: boolean;
  quantity?: number;
}

export interface Note {
  id: string;
  tripId: string;
  title: string;
  content: string;
  day?: number;
  stop?: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  tripName: string;
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  createdAt: string;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  quantity: number;
  unitCost: number;
  amount: number;
}

export interface Invoice {
  id: string;
  tripId: string;
  invoiceNumber: string;
  date: string;
  status: 'pending' | 'paid';
  travelers: string[];
  items: Expense[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
}
