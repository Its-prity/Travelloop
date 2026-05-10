import { useState } from 'react';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { mockChecklist } from '../data/mockData';
import { Plus, RotateCcw, Share2, Trash2 } from 'lucide-react';

export default function PackingChecklistScreen() {
  const [items, setItems] = useState(mockChecklist);
  const packedCount = items.filter((item) => item.packed).length;
  const totalCount = items.length;
  const progress = (packedCount / totalCount) * 100;

  const toggleItem = (id: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)));
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const categoryCounts = {
    Documents: items.filter((i) => i.category === 'Documents'),
    Clothing: items.filter((i) => i.category === 'Clothing'),
    Electronics: items.filter((i) => i.category === 'Electronics'),
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl text-primary mb-2">Packing Checklist</h1>
          <p className="text-muted-foreground">European Adventure • June 15-25, 2026</p>
        </div>

        {/* Progress */}
        <div
          className="bg-card p-6 mb-8"
          style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">
              {packedCount} of {totalCount} items packed
            </span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Checklist Categories */}
        <div className="space-y-6">
          {Object.entries(categoryCounts).map(([category, categoryItems]) => (
            <div
              key={category}
              className="bg-card p-6"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">{category}</h3>
                <Badge
                  variant="outline"
                  className="bg-muted"
                  style={{ borderRadius: 'var(--radius-pill)' }}
                >
                  {categoryItems.filter((i) => i.packed).length} / {categoryItems.length}
                </Badge>
              </div>

              <div className="space-y-3">
                {categoryItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between group hover:bg-muted/50 p-2 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id={item.id}
                        checked={item.packed}
                        onCheckedChange={() => toggleItem(item.id)}
                      />
                      <label
                        htmlFor={item.id}
                        className={`cursor-pointer ${
                          item.packed ? 'line-through text-muted-foreground' : ''
                        }`}
                      >
                        {item.name}
                        {item.quantity && (
                          <span className="text-sm text-muted-foreground ml-2">({item.quantity})</span>
                        )}
                      </label>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <button className="text-sm text-primary hover:underline flex items-center gap-1 mt-2">
                  <Plus className="w-4 h-4" />
                  Add item
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8 justify-center">
          <Button variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset all
          </Button>
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Share Checklist
          </Button>
        </div>
      </div>
    </div>
  );
}
