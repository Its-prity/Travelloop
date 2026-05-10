import { useState } from 'react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Toolbar from '../components/Toolbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { enhancedActivities } from '../data/enhancedMockData';
import { Star, DollarSign, MapPin, Clock, Users } from 'lucide-react';

export default function SearchScreen() {
  const [query] = useState('Adventure Activities');
  const [activities] = useState(enhancedActivities);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const activityTypes = Array.from(new Set(activities.map((a) => a.type)));

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filteredActivities =
    selectedTypes.length === 0
      ? activities
      : activities.filter((a) => selectedTypes.includes(a.type));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Enhanced Header */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-4">
            <Badge
              variant="secondary"
              className="bg-accent text-accent-foreground h-8 px-4"
              style={{ borderRadius: 'var(--radius-pill)' }}
            >
              {query}
              <button className="ml-2 hover:text-destructive">×</button>
            </Badge>
            <span className="text-sm text-muted-foreground">
              {filteredActivities.length} experiences found
            </span>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Discover handpicked activities and experiences from local experts around the world
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Enhanced Filter Sidebar */}
          <aside className="lg:col-span-1">
            <div
              className="bg-card p-6 sticky top-24 rounded-2xl border border-border"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <h3 className="font-bold text-lg mb-6">Filters</h3>

              {/* Activity Type */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Activity Type
                </h4>
                <div className="space-y-3">
                  {activityTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={selectedTypes.includes(type)}
                        onCheckedChange={() => toggleType(type)}
                      />
                      <Label
                        htmlFor={type}
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {type}
                      </Label>
                      <span className="text-xs text-muted-foreground">
                        ({activities.filter((a) => a.type === type).length})
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6 pt-6 border-t border-border">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Price Range
                </h4>
                <div className="space-y-3">
                  {[
                    { label: 'Budget ($0 - $100)', count: 3 },
                    { label: 'Moderate ($100 - $200)', count: 4 },
                    { label: 'Premium ($200+)', count: 1 },
                  ].map((range) => (
                    <div key={range.label} className="flex items-center space-x-2">
                      <Checkbox id={range.label} />
                      <Label
                        htmlFor={range.label}
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {range.label}
                      </Label>
                      <span className="text-xs text-muted-foreground">({range.count})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="pt-6 border-t border-border">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Rating
                </h4>
                <div className="space-y-3">
                  {['4.5+', '4.0+', '3.5+'].map((rating) => (
                    <div key={rating} className="flex items-center space-x-2">
                      <Checkbox id={rating} />
                      <Label
                        htmlFor={rating}
                        className="text-sm font-normal cursor-pointer flex-1 flex items-center gap-1"
                      >
                        <Star className="w-3 h-3 fill-accent text-accent" />
                        {rating} stars
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => setSelectedTypes([])}
              >
                Clear All Filters
              </Button>
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3">
            <Toolbar searchPlaceholder="Refine your search..." showGroupBy={false} />

            <div className="space-y-6 mt-6">
              {filteredActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-card overflow-hidden flex flex-col md:flex-row gap-6 group rounded-2xl border border-border transition-all hover:shadow-xl"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  {/* Image */}
                  <div className="md:w-72 h-64 md:h-auto flex-shrink-0 bg-muted relative overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/95 text-primary border-none shadow-lg">
                        {activity.type}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {activity.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4" />
                        <span>{activity.location}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {activity.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <Star className="w-5 h-5 text-accent fill-accent" />
                          <span className="font-semibold text-lg">{activity.rating}</span>
                          <span className="text-sm text-muted-foreground">(245 reviews)</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">3-4 hours</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span className="text-sm">Max 12 people</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">From</div>
                          <div className="text-2xl font-bold text-primary flex items-center gap-1">
                            <DollarSign className="w-5 h-5" />
                            {activity.price}
                          </div>
                        </div>
                        <Button
                          size="lg"
                          className="bg-primary hover:bg-primary/90 rounded-xl"
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-12 text-center">
              <Button size="lg" variant="outline" className="px-8">
                Load More Experiences
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
