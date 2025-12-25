import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { 
  Dialog, 
  DialogContent, 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Camera, User, Phone, AtSign, Globe, 
  Bell, Lock, Settings as SettingsIcon, 
  Folder, Laptop, X, ChevronRight,
  Languages, LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const translations = {
  ru: {
    settings: 'Настройки',
    myAccount: 'Мой аккаунт',
    notifications: 'Уведомления и звуки',
    privacy: 'Конфиденциальность',
    chats: 'Настройки чатов',
    folders: 'Папки с чатами',
    media: 'Устройства',
    language: 'Язык',
    editProfile: 'Изменить профиль',
    name: 'Имя',
    username: 'Имя пользователя',
    bio: 'О себе',
    phone: 'Номер телефона',
    save: 'Сохранить',
    cancel: 'Отмена',
    bioHint: 'Любые подробности, например: возраст, профессия или город.',
    phoneHint: 'Нажмите, чтобы изменить номер телефона',
    logout: 'Выйти'
  },
  en: {
    settings: 'Settings',
    myAccount: 'My Account',
    notifications: 'Notifications and Sounds',
    privacy: 'Privacy and Security',
    chats: 'Chat Settings',
    folders: 'Chat Folders',
    media: 'Devices',
    language: 'Language',
    editProfile: 'Edit Profile',
    name: 'Name',
    username: 'Username',
    bio: 'Bio',
    phone: 'Phone Number',
    save: 'Save',
    cancel: 'Cancel',
    bioHint: 'Any details such as age, occupation or city.',
    phoneHint: 'Tap to change phone number',
    logout: 'Logout'
  }
};

export function SettingsDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { currentUser, updateUserProfile, language, setLanguage, logout } = useStore();
  const [view, setView] = useState<'main' | 'edit' | 'language'>('main');
  
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [username, setUsername] = useState(currentUser?.username || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');

  const t = translations[language];

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setBio(currentUser.bio || '');
      setUsername(currentUser.username || '');
      setPhone(currentUser.phone || '');
    }
  }, [currentUser, open]);

  if (!currentUser) return null;

  const handleSave = () => {
    updateUserProfile({ name, bio, username, phone });
    setView('main');
  };

  const menuItems = [
    { id: 'account', icon: User, label: t.myAccount, onClick: () => setView('edit') },
    { id: 'notifications', icon: Bell, label: t.notifications },
    { id: 'privacy', icon: Lock, label: t.privacy },
    { id: 'chats', icon: SettingsIcon, label: t.chats },
    { id: 'folders', icon: Folder, label: t.folders },
    { id: 'media', icon: Laptop, label: t.media },
    { id: 'language', icon: Languages, label: t.language, rightText: language === 'ru' ? 'Русский' : 'English', onClick: () => setView('language') },
  ];

  return (
    <Dialog open={open} onOpenChange={(val) => { onOpenChange(val); if(!val) setView('main'); }}>
      <DialogContent className="sm:max-w-[420px] w-[95vw] p-0 overflow-hidden bg-background border-none shadow-2xl flex flex-col h-[85vh] sm:h-[700px] outline-none rounded-2xl">
        <AnimatePresence mode="wait">
          {view === 'main' ? (
            <motion.div 
              key="main"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col h-full"
            >
              <div className="flex items-center justify-between p-4 shrink-0 relative">
                <h2 className="text-xl font-bold">{t.settings}</h2>
                <button 
                  onClick={() => onOpenChange(false)} 
                  className="p-2 hover:bg-muted rounded-full text-muted-foreground transition-colors active:scale-95"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pb-6">
                <div className="px-4 py-2 flex items-center gap-4 mb-2">
                  <div className="relative group shrink-0">
                    <img src={currentUser.avatar} className="w-16 h-16 rounded-full object-cover border-2 border-primary/10" />
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-tight truncate">{currentUser.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{currentUser.phone}</p>
                    <p className="text-sm text-primary truncate">{currentUser.username}</p>
                  </div>
                </div>

                <div className="mt-4 border-t border-border/50 pt-2">
                  {menuItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={item.onClick}
                      className="w-full flex items-center gap-4 px-4 py-3 hover:bg-muted/80 transition-colors group active:bg-muted"
                    >
                      <item.icon className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                      {item.rightText && <span className="text-xs text-primary font-medium">{item.rightText}</span>}
                      {item.onClick && <ChevronRight className="w-4 h-4 text-muted-foreground/50" />}
                    </button>
                  ))}
                  
                  <button 
                    onClick={logout}
                    className="w-full flex items-center gap-4 px-4 py-3 hover:bg-red-500/10 text-red-500 transition-colors mt-2 active:bg-red-500/20"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm font-medium">{t.logout}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : view === 'edit' ? (
            <motion.div
              key="edit"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full"
            >
              <div className="flex items-center justify-between p-4 border-b shrink-0 bg-background z-10">
                <div className="flex items-center gap-4 min-w-0">
                  <button onClick={() => setView('main')} className="p-2 hover:bg-muted rounded-full transition-colors shrink-0">
                    <ChevronRight className="w-5 h-5 rotate-180" />
                  </button>
                  <h2 className="text-lg font-bold truncate">{t.editProfile}</h2>
                </div>
                <Button onClick={handleSave} className="bg-primary text-white rounded-full px-6 h-9 font-bold hover:bg-primary/90 transition-all active:scale-95 shrink-0">
                  {t.save}
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 sm:space-y-8">
                <div className="flex flex-col items-center">
                  <div className="relative group cursor-pointer">
                    <img src={currentUser.avatar} className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-background object-cover shadow-xl" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-primary text-xs font-bold px-1">{t.name}</Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-muted/30 border-none rounded-xl h-11 sm:h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary text-xs font-bold px-1">{t.username}</Label>
                    <Input value={username} onChange={(e) => setUsername(e.target.value)} className="bg-muted/30 border-none rounded-xl h-11 sm:h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary text-xs font-bold px-1">{t.bio}</Label>
                    <Textarea value={bio} onChange={(e) => setBio(e.target.value)} className="bg-muted/30 border-none rounded-xl px-4 py-3 focus-visible:ring-1 focus-visible:ring-primary/50 resize-none min-h-[100px]" />
                    <p className="text-[10px] text-muted-foreground px-1 leading-tight">{t.bioHint}</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary text-xs font-bold px-1">{t.phone}</Label>
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-muted/30 border-none rounded-xl h-11 sm:h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50" />
                    <p className="text-[10px] text-muted-foreground px-1">{t.phoneHint}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="language"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full"
            >
              <div className="flex items-center p-4 border-b shrink-0">
                <button onClick={() => setView('main')} className="p-2 hover:bg-muted rounded-full transition-colors mr-2">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <h2 className="text-lg font-bold">{t.language}</h2>
              </div>
              <div className="p-2">
                <button 
                  onClick={() => { setLanguage('ru'); setView('main'); }}
                  className={cn("w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors", language === 'ru' ? "bg-primary/10 text-primary" : "hover:bg-muted")}
                >
                  <span className="font-medium">Русский</span>
                  {language === 'ru' && <div className="w-2 h-2 rounded-full bg-primary" />}
                </button>
                <button 
                  onClick={() => { setLanguage('en'); setView('main'); }}
                  className={cn("w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors", language === 'en' ? "bg-primary/10 text-primary" : "hover:bg-muted")}
                >
                  <span className="font-medium">English</span>
                  {language === 'en' && <div className="w-2 h-2 rounded-full bg-primary" />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}