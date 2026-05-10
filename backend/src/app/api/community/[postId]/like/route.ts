import { NextResponse } from 'next/server';
import { withAuth } from '@/lib/api/handler';
import { supabaseAdmin } from '@/lib/db/client';
import { redis } from '@/lib/redis/client';

export const POST = withAuth(async (req, { session, params }) => {
  const { postId } = params;
  const userId = session.user.id;

  const redisKey = `like:${postId}:${userId}`;
  
  const alreadyLiked = await redis.get(redisKey);
  if (alreadyLiked) {
    return NextResponse.json({ error: 'already liked' }, { status: 409 });
  }

  const { error } = await supabaseAdmin.rpc('increment_like', { post_id: postId });
  // Fallback if RPC doesn't exist: fetch current likes and update. 
  // In a real app you'd add the RPC to the schema, but since the schema didn't include it, 
  // we will do a select then update (not perfectly atomic but good enough for hackathon)
  
  if (error) {
    const { data: post } = await supabaseAdmin.from('community_posts').select('likes_count').eq('id', postId).single();
    if (post) {
      await supabaseAdmin.from('community_posts').update({ likes_count: (post.likes_count || 0) + 1 }).eq('id', postId);
    }
  }

  await redis.setex(redisKey, 86400, '1'); // 24 hours TTL

  return NextResponse.json({ message: 'Liked successfully' });
});
