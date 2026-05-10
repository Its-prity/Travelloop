// Mock Data for Traveloop
import { User, Trip, Activity, CommunityPost, ChecklistItem, Note, Invoice, Expense } from '../types';

export const mockUser: User = {
  id: '1',
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah.johnson@example.com',
  phone: '+1 (555) 123-4567',
  city: 'San Francisco',
  country: 'United States',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  role: 'user',
};

export const mockTrips: Trip[] = [
  {
    id: '1',
    name: 'European Adventure',
    destination: 'Paris, France',
    startDate: '2026-06-15',
    endDate: '2026-06-25',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    sections: [],
    budget: 5000,
    spent: 0,
  },
  {
    id: '2',
    name: 'Bali Retreat',
    destination: 'Ubud, Bali',
    startDate: '2026-05-05',
    endDate: '2026-05-15',
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    sections: [],
    budget: 3000,
    spent: 1200,
  },
  {
    id: '3',
    name: 'Tokyo Experience',
    destination: 'Tokyo, Japan',
    startDate: '2026-03-10',
    endDate: '2026-03-20',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    sections: [],
    budget: 4500,
    spent: 4200,
  },
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    name: 'Paragliding Adventure',
    type: 'Adventure',
    description: 'Experience the thrill of paragliding over stunning landscapes',
    location: 'Interlaken, Switzerland',
    rating: 4.8,
    price: 150,
    image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800',
  },
  {
    id: '2',
    name: 'Cooking Class',
    type: 'Cultural',
    description: 'Learn to cook authentic local cuisine with expert chefs',
    location: 'Florence, Italy',
    rating: 4.9,
    price: 75,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
  },
  {
    id: '3',
    name: 'Scuba Diving',
    type: 'Water Sports',
    description: 'Explore vibrant coral reefs and marine life',
    location: 'Great Barrier Reef, Australia',
    rating: 4.7,
    price: 200,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
  },
];

export const mockCommunityPosts: CommunityPost[] = [
  {
    id: '1',
    userId: '2',
    userName: 'Alex Chen',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    tripName: 'Iceland Road Trip',
    content: 'Just completed an incredible 10-day road trip around Iceland. The Northern Lights were absolutely breathtaking! Highly recommend staying in Reykjavik for 2 days before heading to the countryside.',
    images: ['https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800'],
    likes: 124,
    comments: 18,
    createdAt: '2026-05-08',
  },
  {
    id: '2',
    userId: '3',
    userName: 'Maria Garcia',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    tripName: 'Trekking in Nepal',
    content: 'Completed the Annapurna Circuit! This trek changed my life. Pro tip: acclimatize properly and don\'t rush. The views are worth every step.',
    images: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800'],
    likes: 89,
    comments: 12,
    createdAt: '2026-05-07',
  },
];

export const mockChecklist: ChecklistItem[] = [
  { id: '1', category: 'Documents', name: 'Passport', packed: true },
  { id: '2', category: 'Documents', name: 'Travel Insurance', packed: true },
  { id: '3', category: 'Documents', name: 'Boarding Pass', packed: false },
  { id: '4', category: 'Clothing', name: 'T-Shirts', packed: true, quantity: 5 },
  { id: '5', category: 'Clothing', name: 'Jeans', packed: false, quantity: 2 },
  { id: '6', category: 'Electronics', name: 'Phone Charger', packed: true },
  { id: '7', category: 'Electronics', name: 'Camera', packed: false },
];

export const mockNotes: Note[] = [
  {
    id: '1',
    tripId: '1',
    title: 'Best Cafes in Paris',
    content: 'Café de Flore - amazing coffee and pastries. Must try the croissants!',
    day: 1,
    createdAt: '2026-05-09',
  },
  {
    id: '2',
    tripId: '1',
    title: 'Louvre Tips',
    content: 'Buy tickets online to skip the line. Best time to visit is early morning on weekdays.',
    day: 2,
    createdAt: '2026-05-09',
  },
];

export const mockExpenses: Expense[] = [
  { id: '1', category: 'Accommodation', description: 'Hotel Paris Downtown', quantity: 5, unitCost: 150, amount: 750 },
  { id: '2', category: 'Transportation', description: 'Flight Tickets (Round Trip)', quantity: 1, unitCost: 800, amount: 800 },
  { id: '3', category: 'Food', description: 'Restaurants & Dining', quantity: 10, unitCost: 50, amount: 500 },
  { id: '4', category: 'Activities', description: 'Museum Passes & Tours', quantity: 3, unitCost: 75, amount: 225 },
];

export const mockInvoice: Invoice = {
  id: 'INV-001',
  tripId: '1',
  invoiceNumber: 'TRV-2026-001',
  date: '2026-05-10',
  status: 'pending',
  travelers: ['Sarah Johnson', 'Mike Peterson'],
  items: mockExpenses,
  subtotal: 2275,
  tax: 113.75,
  discount: 50,
  total: 2338.75,
};

export const mockDestinations = [
  { name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800' },
  { name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800' },
  { name: 'Bali', country: 'Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800' },
  { name: 'Iceland', country: 'Iceland', image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800' },
];
