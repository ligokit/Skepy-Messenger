import { Sidebar } from '@/components/chat/sidebar';
import { ChatWindow } from '@/components/chat/chat-window';
import { CallInterface } from '@/components/chat/call-interface';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import AuthPage from './auth';

export default function Home() {
  const { activeChatId, currentUser } = useStore();

  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <div className={cn(
        "w-full md:w-80 lg:w-[400px] shrink-0 h-full transition-transform duration-300 absolute md:relative z-10 md:z-auto",
        activeChatId ? "-translate-x-full md:translate-x-0" : "translate-x-0"
      )}>
        <Sidebar className="w-full h-full" />
      </div>
      
      <div className={cn(
        "flex-1 h-full w-full absolute md:relative transition-transform duration-300",
        activeChatId ? "translate-x-0" : "translate-x-full md:translate-x-0"
      )}>
        <ChatWindow className="w-full h-full" />
      </div>

      <CallInterface />
    </div>
  );
}