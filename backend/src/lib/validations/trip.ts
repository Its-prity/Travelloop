import { z } from 'zod';

export const createTripSchema = z.object({
  name: z.string().min(1, "Trip name is required"),
  description: z.string().optional(),
  cover_photo: z.string().url().optional(),
  start_date: z.string().datetime().optional(),
  end_date: z.string().datetime().optional(),
  status: z.enum(['upcoming', 'ongoing', 'completed']).optional(),
  is_public: z.boolean().optional(),
});

export const updateTripSchema = createTripSchema.partial();

export const createStopSchema = z.object({
  city_id: z.string().uuid().optional(),
  title: z.string().min(1, "Stop title is required"),
  description: z.string().optional(),
  arrival_date: z.string().datetime().optional(),
  departure_date: z.string().datetime().optional(),
  budget: z.number().min(0).optional(),
  order_index: z.number().int().min(0).optional(),
});

export const createExpenseSchema = z.object({
  category: z.string().min(1, "Category is required"),
  description: z.string().optional(),
  qty: z.number().min(1).optional(),
  unit_cost: z.number().min(0),
});

export const createChecklistItemSchema = z.object({
  category: z.string().optional(),
  label: z.string().min(1, "Label is required"),
});

export const createNoteSchema = z.object({
  title: z.string().min(1, "Title is required"),
  body: z.string().optional(),
  note_date: z.string().datetime().optional(),
  stop_id: z.string().uuid().optional(),
});

export const createCommunityPostSchema = z.object({
  body: z.string().min(10).max(1000),
  trip_id: z.string().uuid().optional(),
});
