import { useState } from 'react';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockNotes } from '../data/mockData';
import { Plus, ChevronRight } from 'lucide-react';

export default function TripNotesScreen() {
  const [filter, setFilter] = useState('all');
  const [notes] = useState(mockNotes);
  const [newNote, setNewNote] = useState({ title: '', content: '', tag: '' });

  const filteredNotes = notes.filter((note) => {
    if (filter === 'all') return true;
    if (filter === 'day') return note.day !== undefined;
    return note.stop !== undefined;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl text-primary mb-2">Trip Notes</h1>
          <p className="text-muted-foreground">European Adventure</p>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-2 mb-6">
          {['all', 'day', 'stop'].map((filterType) => (
            <Button
              key={filterType}
              onClick={() => setFilter(filterType)}
              variant={filter === filterType ? 'default' : 'outline'}
              className={filter === filterType ? 'bg-primary' : ''}
              style={{ borderRadius: 'var(--radius-pill)' }}
            >
              {filterType === 'all' ? 'All' : filterType === 'day' ? 'by Day' : 'by Stop'}
            </Button>
          ))}
        </div>

        {/* Notes List */}
        <div className="space-y-4 mb-24">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-card p-6 cursor-pointer hover:shadow-md transition-shadow"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold">{note.title}</h3>
                    {note.day && (
                      <Badge
                        variant="outline"
                        className="bg-accent/10 text-accent-foreground border-accent/20"
                        style={{ borderRadius: 'var(--radius-pill)' }}
                      >
                        Day {note.day}
                      </Badge>
                    )}
                    {note.stop && (
                      <Badge
                        variant="outline"
                        className="bg-primary/10 text-primary border-primary/20"
                        style={{ borderRadius: 'var(--radius-pill)' }}
                      >
                        {note.stop}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">{note.content}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>

        {/* Floating Add Button */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="fixed bottom-8 right-8 h-14 px-6 bg-accent text-foreground hover:bg-accent/90 shadow-lg"
              style={{ borderRadius: 'var(--radius-pill)' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Note
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Note</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Note title..."
                  value={newNote.title}
                  onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your note here..."
                  rows={6}
                  value={newNote.content}
                  onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="tag">Tag</Label>
                <Select value={newNote.tag} onValueChange={(value) => setNewNote({ ...newNote, tag: value })}>
                  <SelectTrigger id="tag" className="mt-1">
                    <SelectValue placeholder="Select a tag" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day1">Day 1</SelectItem>
                    <SelectItem value="day2">Day 2</SelectItem>
                    <SelectItem value="day3">Day 3</SelectItem>
                    <SelectItem value="paris">Paris</SelectItem>
                    <SelectItem value="lyon">Lyon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">Save Note</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
