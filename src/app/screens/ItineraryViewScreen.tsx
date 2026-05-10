import Navbar from '../components/Navbar';
import Toolbar from '../components/Toolbar';
import { Badge } from '../components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { Activity } from 'lucide-react';

export default function ItineraryViewScreen() {
  const itinerary = [
    {
      day: 1,
      date: 'June 15, 2026',
      activities: [
        { time: '09:00', name: 'Eiffel Tower Visit', physicalActivity: 'medium', expense: 25 },
        { time: '12:00', name: 'Lunch at Café de Flore', physicalActivity: 'low', expense: 40 },
        { time: '14:00', name: 'Louvre Museum', physicalActivity: 'medium', expense: 20 },
        { time: '18:00', name: 'Seine River Cruise', physicalActivity: 'low', expense: 35 },
      ],
      total: 120,
    },
    {
      day: 2,
      date: 'June 16, 2026',
      activities: [
        { time: '10:00', name: 'Montmartre Walking Tour', physicalActivity: 'high', expense: 15 },
        { time: '13:00', name: 'Lunch at Local Bistro', physicalActivity: 'low', expense: 35 },
        { time: '15:00', name: 'Sacré-Cœur Basilica', physicalActivity: 'medium', expense: 0 },
      ],
      total: 50,
    },
  ];

  const budget = { total: 5000, spent: 2275, remaining: 2725 };

  const activityColors = {
    low: 'bg-success/20 text-success border-success/30',
    medium: 'bg-accent/20 text-accent-foreground border-accent/30',
    high: 'bg-destructive/20 text-destructive border-destructive/30',
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-5xl text-primary mb-8">European Adventure</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Toolbar searchPlaceholder="Search activities..." />

            <div className="mt-6">
              <Accordion type="single" collapsible className="space-y-4">
                {itinerary.map((day) => (
                  <AccordionItem
                    key={day.day}
                    value={`day-${day.day}`}
                    className="bg-card border-none"
                    style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
                  >
                    <AccordionTrigger className="px-6 hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-semibold">Day {day.day}</span>
                          <span className="text-sm text-muted-foreground">— {day.date}</span>
                        </div>
                        <span className="text-sm font-medium text-accent">${day.total}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-3 mt-2">
                        {day.activities.map((activity, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-12 gap-4 items-center p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <div className="col-span-2 text-sm text-muted-foreground">{activity.time}</div>
                            <div className="col-span-5 font-medium">{activity.name}</div>
                            <div className="col-span-3">
                              <Badge
                                variant="outline"
                                className={activityColors[activity.physicalActivity as keyof typeof activityColors]}
                                style={{ borderRadius: 'var(--radius-pill)' }}
                              >
                                <Activity className="w-3 h-3 mr-1" />
                                {activity.physicalActivity}
                              </Badge>
                            </div>
                            <div className="col-span-2 text-right font-medium">${activity.expense}</div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Budget Sidebar */}
          <div className="lg:col-span-1">
            <div
              className="bg-card p-6 sticky top-24"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <h3 className="text-xl font-semibold mb-6">Budget Overview</h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Budget</span>
                  <span className="font-semibold text-lg">${budget.total.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Spent</span>
                  <span className="font-semibold text-lg text-accent">${budget.spent.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-sm text-muted-foreground">Remaining</span>
                  <span className="font-semibold text-lg text-success">${budget.remaining.toLocaleString()}</span>
                </div>
              </div>

              {/* Progress Circle or Chart Placeholder */}
              <div className="mt-6 aspect-square bg-muted rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{Math.round((budget.spent / budget.total) * 100)}%</div>
                  <div className="text-sm text-muted-foreground">Used</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
