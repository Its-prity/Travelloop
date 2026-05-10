import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { renderToStream } from '@react-pdf/renderer';
import { InvoiceDocument } from '@/lib/pdf/invoice';
import crypto from 'crypto';

export const GET = withAuth(async (req, { session, params }) => {
  const { id: tripId } = params;

  const { data: trip, error } = await supabaseAdmin
    .from('trips')
    .select(`
      *,
      users (name, email),
      stops (id, city_id, budget),
      expenses (*)
    `)
    .eq('id', tripId)
    .single();

  if (error || !trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 });

  if (trip.user_id !== session.user.id && !trip.is_public) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const subtotal = trip.expenses.reduce((sum: number, exp: any) => sum + Number(exp.amount), 0);
  const tax = subtotal * 0.05;
  const grand_total = subtotal + tax;

  const invoiceData = {
    invoice_id: crypto.randomUUID(),
    generated_at: new Date().toISOString(),
    trip: { name: trip.name },
    traveler: { name: trip.users.name, email: trip.users.email },
    line_items: trip.expenses,
    subtotal,
    tax,
    discount: 0,
    grand_total,
  };

  const stream = await renderToStream(<InvoiceDocument data={invoiceData} />);

  return new NextResponse(stream as unknown as ReadableStream, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="invoice-${tripId}.pdf"`,
    },
  });
});
