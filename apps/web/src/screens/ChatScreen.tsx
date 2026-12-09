import { useAuth } from '@/features/auth';

export default function ChatScreen() {
  const { user, logOut } = useAuth();
  return (
    <>
      {user?.name}&apos;s chat <br />
      <button onClick={() => logOut()}>Log Out</button>
    </>
  );
}
