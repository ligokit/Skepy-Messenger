import { format } from 'date-fns';
import { useStore } from '@/lib/store';
import { Search, PenSquare, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { SettingsDialog } from '@/components/profile/settings-dialog';

export function Sidebar({ className }: { className?: string }) {
  const { chats, users, currentUser, activeChatId, setActiveChat } = useStore();

  return (
    <div className={cn("flex flex-col h-full bg-card border-r border-border", className)}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <SettingsDialog>
            <div className="relative group cursor-pointer">
              <img 
                src={currentUser.avatar} 
                alt="Profile" 
                className="w-10 h-10 rounded-full object-cover transition-opacity hover:opacity-90"
                data-testid="img-user-avatar"
              />
              <div className="absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </SettingsDialog>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            Skepy
          </h1>
        </div>
        
        <div className="flex gap-2">
           {/* Placeholder for menu if needed later */}
           <button className="p-2 hover:bg-muted rounded-full transition-colors" data-testid="btn-new-chat">
            <PenSquare className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pb-2 shrink-0">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full bg-muted/50 hover:bg-muted focus:bg-background border border-transparent focus:border-primary/20 rounded-xl py-2 pl-9 pr-4 text-sm outline-none transition-all placeholder:text-muted-foreground/70"
            data-testid="input-search"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
        {chats.map((chat) => {
          const otherParticipantId = chat.participants.find(p => p !== currentUser.id);
          const otherParticipant = users.find(u => u.id === otherParticipantId);
          const isActive = activeChatId === chat.id;

          if (!otherParticipant) return null;

          return (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setActiveChat(chat.id)}
              className={cn(
                "group p-3 rounded-xl cursor-pointer transition-all duration-200 flex items-center gap-3",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "hover:bg-muted/60"
              )}
              data-testid={`chat-item-${chat.id}`}
            >
              <div className="relative shrink-0">
                <img 
                  src={otherParticipant.avatar} 
                  alt={otherParticipant.name}
                  className="w-12 h-12 rounded-full object-cover bg-muted"
                />
                {otherParticipant.status === 'online' && (
                  <div className={cn(
                    "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2",
                    isActive ? "border-primary bg-white" : "border-card bg-green-500"
                  )} />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className={cn("font-semibold truncate", isActive ? "text-white" : "text-foreground")}>
                    {otherParticipant.name}
                  </h3>
                  {chat.lastMessageTime && (
                    <span className={cn("text-xs shrink-0", isActive ? "text-primary-foreground/80" : "text-muted-foreground")}>
                      {format(new Date(chat.lastMessageTime), 'HH:mm')}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <p className={cn(
                    "text-sm truncate pr-2", 
                    isActive ? "text-primary-foreground/90" : "text-muted-foreground"
                  )}>
                    {chat.lastMessage}
                  </p>
                  {chat.unreadCount > 0 && (
                    <span className={cn(
                      "flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold",
                      isActive ? "bg-white text-primary" : "bg-primary text-white"
                    )}>
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}