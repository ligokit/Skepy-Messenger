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
  Folder, Laptop, Volume2, Battery, Languages,
  HelpCircle, Info, MessageCircle, X, ChevronRight,
  Star, CreditCard, ShoppingBag, Gift, MoreVertical,
  Maximize
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function SettingsDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { currentUser, updateUserProfile } = useStore();
  const [view, setView] = useState<'main' | 'edit'>('main');
  
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [username, setUsername] = useState(currentUser?.username || '');

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setBio(currentUser.bio || '');
      setUsername(currentUser.username || '');
    }
  }, [currentUser, open]);

  if (!currentUser) return null;

  const handleSave = () => {
    updateUserProfile({ name, bio, username });
    setView('main');
  };

  const menuSections = [
    [
      { id: 'account', icon: User, label: 'Мой аккаунт', onClick: () => setView('edit') },
      { id: 'notifications', icon: Bell, label: 'Уведомления и звуки' },
      { id: 'privacy', icon: Lock, label: 'Конфиденциальность' },
      { id: 'chats', icon: MessageCircle, label: 'Настройки чатов' },
      { id: 'folders', icon: Folder, label: 'Папки с чатами' },
      { id: 'advanced', icon: SettingsIcon, label: 'Продвинутые настройки' },
      { id: 'media', icon: Volume2, label: 'Звук и камера' },
      { id: 'battery', icon: Battery, label: 'Заряд батареи и анимация' },
      { id: 'language', icon: Languages, label: 'Язык', rightText: 'Русский' },
    ],
    [
      { id: 'premium', icon: Star, label: 'Telegram Premium', color: 'text-purple-400' },
      { id: 'stars', icon: Star, label: 'Мои звёзды', rightText: '191', color: 'text-orange-400' },
      { id: 'business', icon: ShoppingBag, label: 'Telegram для бизнеса' },
      { id: 'gift', icon: Gift, label: 'Отправить подарок', badge: 'НОВОЕ' },
    ],
    [
      { id: 'faq', icon: HelpCircle, label: 'Вопросы о Telegram' },
      { id: 'features', icon: Info, label: 'Возможности Telegram' },
      { id: 'ask', icon: MessageCircle, label: 'Задать вопрос' },
    ]
  ];

  return (
    <Dialog open={open} onOpenChange={(val) => { onOpenChange(val); if(!val) setView('main'); }}>
      <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden bg-background border-none shadow-2xl flex flex-col h-[85vh] max-h-[700px]">
        <AnimatePresence mode="wait">
          {view === 'main' ? (
            <motion.div 
              key="main"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 shrink-0">
                <h2 className="text-xl font-bold">Настройки</h2>
                <div className="flex items-center gap-1">
                  <button className="p-2 hover:bg-muted rounded-full text-muted-foreground"><Maximize className="w-4 h-4" /></button>
                  <button className="p-2 hover:bg-muted rounded-full text-muted-foreground"><MoreVertical className="w-4 h-4" /></button>
                  <button onClick={() => onOpenChange(false)} className="p-2 hover:bg-muted rounded-full text-muted-foreground"><X className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pb-6">
                {/* User Info Card */}
                <div className="px-4 py-2 flex items-center gap-4 mb-2">
                  <div className="relative group shrink-0">
                    <img src={currentUser.avatar} className="w-16 h-16 rounded-full object-cover border-2 border-primary/10" />
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-tight">{currentUser.name}</h3>
                    <p className="text-sm text-muted-foreground">{currentUser.phone}</p>
                    <p className="text-sm text-primary">{currentUser.username}</p>
                  </div>
                </div>

                {/* Sections */}
                {menuSections.map((section, sIdx) => (
                  <div key={sIdx} className="mt-4 border-t border-border/50 pt-2">
                    {section.map((item) => (
                      <button 
                        key={item.id}
                        onClick={item.onClick}
                        className="w-full flex items-center gap-4 px-4 py-2.5 hover:bg-muted/80 transition-colors group"
                      >
                        <item.icon className={cn("w-5 h-5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors", item.color)} />
                        <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                        {item.rightText && <span className="text-xs text-primary font-medium">{item.rightText}</span>}
                        {item.badge && <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-bold">{item.badge}</span>}
                        {item.onClick && <ChevronRight className="w-4 h-4 text-muted-foreground/50" />}
                      </button>
                    ))}
                  </div>
                ))}
                
                {/* Scale Slider Placeholder (as in screenshot) */}
                <div className="mt-4 border-t border-border/50 p-4 space-y-4">
                   <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <Globe className="w-5 h-5 text-muted-foreground" />
                       <span className="text-sm font-medium">Масштаб по умолчанию</span>
                     </div>
                     <div className="w-8 h-4 bg-primary rounded-full relative">
                        <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" />
                     </div>
                   </div>
                   <input type="range" className="w-full accent-primary h-1 bg-muted rounded-full appearance-none" defaultValue={50} />
                   <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>100%</span>
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edit"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full"
            >
              <div className="flex items-center justify-between p-4 border-b shrink-0">
                <div className="flex items-center gap-4">
                  <button onClick={() => setView('main')} className="p-2 hover:bg-muted rounded-full transition-colors"><ChevronRight className="w-5 h-5 rotate-180" /></button>
                  <h2 className="text-lg font-bold">Edit Profile</h2>
                </div>
                <Button onClick={handleSave} className="bg-primary text-white rounded-full px-6 h-8 text-xs font-bold hover:bg-primary/90 transition-all active:scale-95">Save</Button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <div className="flex flex-col items-center">
                  <div className="relative group cursor-pointer">
                    <img 
                      src={currentUser.avatar} 
                      alt="Profile" 
                      className="w-24 h-24 rounded-full border-4 border-background object-cover shadow-xl"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-primary text-xs font-bold flex items-center gap-2 px-1">
                      <User className="w-3.5 h-3.5" /> Name
                    </Label>
                    <Input 
                      id="name" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      className="bg-muted/30 border-none rounded-xl h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-primary text-xs font-bold flex items-center gap-2 px-1">
                      <AtSign className="w-3.5 h-3.5" /> Username
                    </Label>
                    <Input 
                      id="username" 
                      value={username} 
                      onChange={(e) => setUsername(e.target.value)} 
                      className="bg-muted/30 border-none rounded-xl h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-primary text-xs font-bold flex items-center gap-2 px-1">
                      <Globe className="w-3.5 h-3.5" /> Bio
                    </Label>
                    <Textarea 
                      id="bio" 
                      value={bio} 
                      onChange={(e) => setBio(e.target.value)} 
                      className="bg-muted/30 border-none rounded-xl px-4 py-3 focus-visible:ring-1 focus-visible:ring-primary/50 resize-none min-h-[120px] transition-all"
                    />
                    <p className="text-[10px] text-muted-foreground px-1 leading-relaxed">
                      Any details such as age, occupation or city.
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-border/50">
                     <div className="flex items-center gap-4 text-muted-foreground p-4 bg-muted/20 rounded-2xl hover:bg-muted/30 cursor-pointer transition-colors group">
                        <Phone className="w-5 h-5 group-hover:text-primary transition-colors" />
                        <div className="flex-1">
                          <p className="text-sm font-bold text-foreground">{currentUser.phone}</p>
                          <p className="text-[10px]">Tap to change phone number</p>
                        </div>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                     </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}