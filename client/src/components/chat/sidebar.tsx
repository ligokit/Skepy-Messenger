import { format } from 'date-fns';
import { useStore } from '@/lib/store';
import { Search, PenSquare, Menu, Settings, Users, User, Phone, Bookmark, Moon, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { SettingsDialog } from '@/components/profile/settings-dialog';

export function Sidebar({ className }: { className?: string }) {
  const { chats, users, currentUser, activeChatId, setActiveChat, isDarkMode, toggleDarkMode, logout } = useStore();
  const [showDrawer, setShowDrawer] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (!currentUser) return null;

  const menuItems = [
    { icon: User, label: 'My Profile', onClick: () => { setShowSettings(true); setShowDrawer(false); } },
    { icon: Bookmark, label: 'Saved Messages', onClick: () => {} },
    { icon: Users, label: 'Contacts', onClick: () => {} },
    { icon: Phone, label: 'Calls', onClick: () => {} },
    { icon: Settings, label: 'Settings', onClick: () => { setShowSettings(true); setShowDrawer(false); } },
  ];

  return (
    <div className={cn("flex flex-col h-full bg-card border-r border-border relative", className)}>
      <SettingsDialog open={showSettings} onOpenChange={setShowSettings} />
      
      {/* Drawer Overlay */}
      <AnimatePresence>
        {showDrawer && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDrawer(false)}
            className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Side Drawer (Telegram Style) */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: showDrawer ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute top-0 left-0 bottom-0 w-[280px] bg-card z-50 border-r shadow-2xl flex flex-col"
      >
        <div className="p-4 bg-primary/5 border-b border-primary/10">
          <img src={currentUser.avatar} className="w-16 h-16 rounded-full border-2 border-primary/20 mb-3 object-cover" />
          <h3 className="font-bold text-lg leading-tight">{currentUser.name}</h3>
          <p className="text-sm text-muted-foreground">{currentUser.username}</p>
        </div>
        
        <div className="flex-1 py-2 overflow-y-auto">
          {menuItems.map((item, idx) => (
            <button 
              key={idx}
              onClick={item.onClick}
              className="w-full flex items-center gap-4 px-4 py-3 hover:bg-muted/80 transition-colors text-foreground"
            >
              <item.icon className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
          
          <div className="h-px bg-border my-2" />
          
          <div className="flex items-center justify-between px-4 py-3 hover:bg-muted/80 transition-colors">
            <div className="flex items-center gap-4">
              <Moon className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Dark Mode</span>
            </div>
            <button 
              onClick={toggleDarkMode}
              className={cn(
                "w-10 h-5 rounded-full relative transition-colors",
                isDarkMode ? "bg-primary" : "bg-muted"
              )}
            >
              <div className={cn(
                "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
                isDarkMode ? "left-6" : "left-1"
              )} />
            </button>
          </div>

          <button 
            onClick={logout}
            className="w-full flex items-center gap-4 px-4 py-3 hover:bg-red-500/10 text-red-500 transition-colors mt-auto"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.div>

      {/* Header */}
      <div className="p-4 flex items-center gap-4 shrink-0">
        <button 
          onClick={() => setShowDrawer(true)}
          className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative flex-1 group">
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
                  className="w-12 h-12 rounded-full object-cover bg-muted shadow-sm"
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