'use client';
import { useAuth } from '@/features/auth';
import AuthScreen from '@/screens/AuthScreen';
import ChatScreen from '@/screens/ChatScreen';

export default function Bootstrap() {
  const { status } = useAuth();

  if (status === 'loading') {
    return 'Loading...';
  }

  if (status === 'unauthenticated') {
    return <AuthScreen />;
  }

  return <ChatScreen />;
}
