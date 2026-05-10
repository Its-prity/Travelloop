import { auth } from './config';
import { Session } from 'next-auth';

export async function requireAuth(): Promise<Session> {
  const session = await auth();
  
  if (!session?.user?.id) {
    throw new Error('Unauthorized');
  }
  
  return session;
}
