import { useState } from 'react';
import Navbar from '../components/Navbar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, MapPin, TrendingUp, Globe } from 'lucide-react';

export default function AdminScreen() {
  const [activeTab, setActiveTab] = useState('users');

  const users = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah.j@example.com', trips: 5, status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
    { id: '2', name: 'Alex Chen', email: 'alex.c@example.com', trips: 3, status: 'Active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
    { id: '3', name: 'Maria Garcia', email: 'maria.g@example.com', trips: 8, status: 'Active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400' },
  ];

  const popularCities = [
    { rank: 1, name: 'Paris', country: 'France', visits: 1234 },
    { rank: 2, name: 'Tokyo', country: 'Japan', visits: 1089 },
    { rank: 3, name: 'Bali', country: 'Indonesia', visits: 987 },
    { rank: 4, name: 'Iceland', country: 'Iceland', visits: 876 },
    { rank: 5, name: 'New York', country: 'USA', visits: 765 },
  ];

  const popularActivities = [
    { rank: 1, name: 'Paragliding', category: 'Adventure', usage: 543 },
    { rank: 2, name: 'Cooking Classes', category: 'Cultural', usage: 489 },
    { rank: 3, name: 'Scuba Diving', category: 'Water Sports', usage: 412 },
    { rank: 4, name: 'City Tours', category: 'Cultural', usage: 398 },
    { rank: 5, name: 'Wine Tasting', category: 'Food & Drink', usage: 367 },
  ];

  const userGrowthData = [
    { month: 'Jan', users: 120 },
    { month: 'Feb', users: 185 },
    { month: 'Mar', users: 240 },
    { month: 'Apr', users: 310 },
    { month: 'May', users: 420 },
  ];

  const tripsData = [
    { month: 'Jan', trips: 45 },
    { month: 'Feb', trips: 72 },
    { month: 'Mar', trips: 98 },
    { month: 'Apr', trips: 135 },
    { month: 'May', trips: 167 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-5xl text-primary mb-8">Admin Panel</h1>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="users">Manage Users</TabsTrigger>
            <TabsTrigger value="cities">Popular Cities</TabsTrigger>
            <TabsTrigger value="activities">Popular Activities</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Manage Users */}
          <TabsContent value="users">
            <div
              className="bg-card overflow-hidden"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="text-center">Trip Count</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell className="text-center">{user.trips}</TableCell>
                      <TableCell>
                        <Badge
                          className="bg-success text-success-foreground"
                          style={{ borderRadius: 'var(--radius-pill)' }}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          View Trips
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Popular Cities */}
          <TabsContent value="cities">
            <div
              className="bg-card p-6"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="space-y-4">
                {popularCities.map((city) => (
                  <div key={city.rank} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <span className="text-2xl font-bold text-accent">{city.rank}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{city.name}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {city.country}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">{city.visits.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">visits</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Popular Activities */}
          <TabsContent value="activities">
            <div
              className="bg-card p-6"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="space-y-4">
                {popularActivities.map((activity) => (
                  <div key={activity.rank} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">{activity.rank}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{activity.name}</h4>
                      <Badge
                        variant="outline"
                        className="mt-1"
                        style={{ borderRadius: 'var(--radius-pill)' }}
                      >
                        {activity.category}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">{activity.usage.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">bookings</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Total Users', value: '420', icon: Users, color: 'text-primary' },
                { label: 'Trips Created', value: '167', icon: Globe, color: 'text-accent' },
                { label: 'Avg Trip Length', value: '8 days', icon: TrendingUp, color: 'text-success' },
                { label: 'Top Destination', value: 'Paris', icon: MapPin, color: 'text-destructive' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-card p-6"
                  style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div
                className="bg-card p-6"
                style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
              >
                <h3 className="text-lg font-semibold mb-4">User Growth</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#1A3A2A" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div
                className="bg-card p-6"
                style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
              >
                <h3 className="text-lg font-semibold mb-4">Trips by Month</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={tripsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="trips" fill="#E8A838" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
