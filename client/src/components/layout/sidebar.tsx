import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { 
  MessageSquare, 
  Bookmark, 
  Users, 
  Phone, 
  Settings as SettingsIcon, 
  Moon, 
  Sun,
  LogOut,
  UserCircle
} from 'lucide-react';

const translations = {
  ru: {
    myProfile: 'Мой профиль',
    savedMessages: 'Избранное',
    contacts: 'Контакты',
    calls: 'Звонки',
    settings: 'Настройки',
    darkMode: 'Темная тема',
    logout: 'Выйти'
  },
  en: {
    myProfile: 'My Profile',
    savedMessages: 'Saved Messages',
    contacts: 'Contacts',
    calls: 'Calls',
    settings: 'Settings',
    darkMode: 'Dark Mode',
    logout: 'Logout'
  }
};

export function Sidebar({ 
  onOpenSettings, 
  onOpenProfile, 
  className 
}: { 
  onOpenSettings: () => void, 
  onOpenProfile: () => void,
  className?: string 
}) {
  const { currentUser, isDarkMode, toggleDarkMode, logout, language } = useStore();
  const t = translations[language];

  if (!currentUser) return null;

  const menuItems = [
    { id: 'profile', icon: UserCircle, label: t.myProfile, onClick: onOpenProfile },
    { id: 'saved', icon: Bookmark, label: t.savedMessages },
    { id: 'contacts', icon: Users, label: t.contacts },
    { id: 'calls', icon: Phone, label: t.calls },
    { id: 'settings', icon: SettingsIcon, label: t.settings, onClick: onOpenSettings },
  ];

  return (
    <div className={cn("flex flex-col h-full bg-card border-r w-72 shrink-0 transition-all duration-300", className)}>
      {/* User Profile Header */}
      <div className="p-6 pb-4">
        <div className="flex flex-col gap-3">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 shadow-md">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight truncate">{currentUser.name}</span>
            <span className="text-sm text-muted-foreground truncate">{currentUser.username}</span>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={item.onClick}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-muted/80 text-foreground transition-all duration-200 group active:scale-[0.98]"
          >
            <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t space-y-2">
        <div className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-4">
            {isDarkMode ? <Moon className="w-5 h-5 text-muted-foreground" /> : <Sun className="w-5 h-5 text-muted-foreground" />}
            <span className="text-sm font-semibold">{t.darkMode}</span>
          </div>
          <button
            onClick={toggleDarkMode}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
              isDarkMode ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                isDarkMode ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-red-500/10 text-red-500 transition-all duration-200 group active:scale-[0.98]"
        >
          <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          <span className="text-sm font-semibold">{t.logout}</span>
        </button>
      </div>
    </div>
  );
}