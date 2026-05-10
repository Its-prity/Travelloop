import { useState } from 'react';
import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { GripVertical, Plus, Trash2 } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  budget: string;
}

export default function BuildItineraryScreen() {
  const navigate = useNavigate();
  const [tripName] = useState('European Adventure');
  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      budget: '',
    },
  ]);

  const addSection = () => {
    setSections([
      ...sections,
      {
        id: Date.now().toString(),
        title: '',
        description: '',
        startDate: '',
        endDate: '',
        budget: '',
      },
    ]);
  };

  const removeSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id));
  };

  const updateSection = (id: string, field: keyof Section, value: string) => {
    setSections(
      sections.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-5xl text-primary mb-2">{tripName}</h1>
            <Badge className="bg-accent text-accent-foreground" style={{ borderRadius: 'var(--radius-pill)' }}>
              Draft
            </Badge>
          </div>
        </div>

        <div className="space-y-6 mb-24">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className="bg-card p-6 border-l-4 border-accent"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                  <h3 className="text-xl font-semibold">Section {index + 1}</h3>
                </div>
                {sections.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSection(section.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor={`title-${section.id}`}>Title</Label>
                  <Input
                    id={`title-${section.id}`}
                    placeholder="e.g., Exploring Paris"
                    value={section.title}
                    onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor={`description-${section.id}`}>Description</Label>
                  <Textarea
                    id={`description-${section.id}`}
                    placeholder="Describe what you'll be doing during this section..."
                    rows={3}
                    value={section.description}
                    onChange={(e) => updateSection(section.id, 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor={`start-${section.id}`}>Start Date</Label>
                    <Input
                      id={`start-${section.id}`}
                      type="date"
                      value={section.startDate}
                      onChange={(e) => updateSection(section.id, 'startDate', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor={`end-${section.id}`}>End Date</Label>
                    <Input
                      id={`end-${section.id}`}
                      type="date"
                      value={section.endDate}
                      onChange={(e) => updateSection(section.id, 'endDate', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor={`budget-${section.id}`}>Budget</Label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        id={`budget-${section.id}`}
                        type="number"
                        placeholder="0.00"
                        value={section.budget}
                        onChange={(e) => updateSection(section.id, 'budget', e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Add Another Section */}
          <button
            onClick={addSection}
            className="w-full p-6 border-2 border-dashed border-border rounded-[16px] text-muted-foreground hover:text-primary hover:border-primary transition-colors"
          >
            <Plus className="w-5 h-5 inline mr-2" />
            Add another Section
          </button>
        </div>

        {/* Sticky Footer */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border py-4 px-6">
          <div className="max-w-4xl mx-auto flex justify-end">
            <Button
              onClick={() => navigate('/my-trips')}
              className="h-11 px-8 bg-primary hover:bg-primary/90"
            >
              Save Itinerary
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
