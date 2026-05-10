import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';

export const POST = withAuth(async (req, { session, params }) => {
  const { id } = params;

  if (session.user.id !== id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get('file') as File;

  if (!file) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: 'Invalid file type or size (max 5MB)' }, { status: 400 });
  }

  const timestamp = new Date().getTime();
  const ext = file.type === 'image/jpeg' ? 'jpg' : 'png';
  const filePath = `${id}/${timestamp}.${ext}`;

  const { error: uploadError } = await supabaseAdmin.storage
    .from('avatars')
    .upload(filePath, file, { contentType: file.type });

  if (uploadError) throw new Error(uploadError.message);

  const { data: publicUrlData } = supabaseAdmin.storage
    .from('avatars')
    .getPublicUrl(filePath);

  const photo_url = publicUrlData.publicUrl;

  await supabaseAdmin
    .from('users')
    .update({ photo_url })
    .eq('id', id);

  return NextResponse.json({ photo_url }, { status: 201 });
});
