import { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { User as UserIcon, Phone, AtSign, Globe, MessageSquare, Bell, MoreHorizontal, X, Pencil, Trash2, ShieldAlert, Camera } from 'lucide-react';
import { User, useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function ContactInfoDialog({ 
  user, 
  open, 
  onOpenChange 
}: { 
  user: User, 
  open: boolean, 
  onOpenChange: (open: boolean) => void 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const { updateUserContact, startCall, language } = useStore();
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username || '');
  const [bio, setBio] = useState(user.bio || '');

  useEffect(() => {
    setName(user.name);
    setUsername(user.username || '');
    setBio(user.bio || '');
  }, [user, open]);

  const handleSave = () => {
    updateUserContact(user.id, { name, username, bio });
    setIsEditing(false);
  };

  const t = {
    ru: {
      online: 'в сети',
      lastSeen: 'был(а) недавно',
      chat: 'Чат',
      sound: 'Звук',
      call: 'Звонок',
      more: 'Ещё',
      username: 'Имя пользователя',
      bio: 'О себе',
      edit: 'Изменить контакт',
      delete: 'Удалить контакт',
      block: 'Заблокировать',
      editTitle: 'Изменить контакт',
      name: 'Имя',
      lastName: 'Фамилия (необязательно)',
      note: 'Заметка (видна только Вам)',
      done: 'Готово',
      cancel: 'Отмена',
      hint: 'Изменения видны только Вам'
    },
    en: {
      online: 'online',
      lastSeen: 'last seen recently',
      chat: 'Chat',
      sound: 'Sound',
      call: 'Call',
      more: 'More',
      username: 'Username',
      bio: 'Bio',
      edit: 'Edit Contact',
      delete: 'Delete Contact',
      block: 'Block User',
      editTitle: 'Edit Contact',
      name: 'Name',
      lastName: 'Last Name (Optional)',
      note: 'Note (Only visible to you)',
      done: 'Done',
      cancel: 'Cancel',
      hint: 'Changes are only visible to you'
    }
  }[language];

  return (
    <Dialog open={open} onOpenChange={(val) => { onOpenChange(val); if(!val) setIsEditing(false); }}>
      <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden bg-background border-none shadow-2xl outline-none">
        <AnimatePresence mode="wait">
          {!isEditing ? (
            <motion.div
              key="info"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col"
            >
              <div className="relative h-48 bg-muted flex items-center justify-center">
                <img src={user.avatar} className="w-full h-full object-cover opacity-80 blur-sm absolute inset-0" />
                <div className="relative z-10 text-center">
                  <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-background mx-auto mb-2 object-cover" />
                  <h2 className="text-xl font-bold text-white drop-shadow-md">{user.name}</h2>
                  <p className="text-white/80 text-sm drop-shadow-sm">{user.status === 'online' ? t.online : t.lastSeen}</p>
                </div>
                <button 
                  onClick={() => onOpenChange(false)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-2 grid grid-cols-4 border-b">
                <button className="flex flex-col items-center gap-1 p-2 hover:bg-muted rounded-xl transition-colors">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-medium">{t.chat}</span>
                </button>
                <button className="flex flex-col items-center gap-1 p-2 hover:bg-muted rounded-xl transition-colors">
                  <Bell className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-medium">{t.sound}</span>
                </button>
                <button 
                  onClick={() => startCall('audio')}
                  className="flex flex-col items-center gap-1 p-2 hover:bg-muted rounded-xl transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-medium">{t.call}</span>
                </button>
                <button className="flex flex-col items-center gap-1 p-2 hover:bg-muted rounded-xl transition-colors">
                  <MoreHorizontal className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-medium">{t.more}</span>
                </button>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex gap-4">
                  <AtSign className="w-5 h-5 text-muted-foreground shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{user.username}</p>
                    <p className="text-xs text-muted-foreground">{t.username}</p>
                  </div>
                </div>
                {user.bio && (
                  <div className="flex gap-4">
                    <Globe className="w-5 h-5 text-muted-foreground shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{user.bio}</p>
                      <p className="text-xs text-muted-foreground">{t.bio}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-2 border-t space-y-1">
                <button 
                  onClick={() => setIsEditing(true)}
                  className="w-full flex items-center gap-4 px-4 py-3 hover:bg-muted rounded-lg text-foreground transition-colors"
                >
                  <Pencil className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-medium">{t.edit}</span>
                </button>
                <button className="w-full flex items-center gap-4 px-4 py-3 hover:bg-muted rounded-lg text-foreground transition-colors">
                  <Trash2 className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-medium">{t.delete}</span>
                </button>
                <button className="w-full flex items-center gap-4 px-4 py-3 hover:bg-muted rounded-lg text-red-500 transition-colors">
                  <ShieldAlert className="w-5 h-5" />
                  <span className="text-sm font-medium">{t.block}</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edit"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-6 space-y-6"
            >
              <DialogHeader>
                <DialogTitle>{t.editTitle}</DialogTitle>
              </DialogHeader>

              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                  <img src={user.avatar} className="w-24 h-24 rounded-full border-2 border-primary/20 object-cover" />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{t.hint}</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-primary text-xs font-bold px-1">{t.name}</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-muted/30 border-none rounded-xl h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50" />
                </div>
                <div className="space-y-2">
                  <Label className="text-primary text-xs font-bold px-1">{t.lastName}</Label>
                  <Input placeholder={t.lastName} className="bg-muted/30 border-none rounded-xl h-12 px-4 focus-visible:ring-1 focus-visible:ring-primary/50" />
                </div>
                <div className="space-y-2">
                  <Label className="text-primary text-xs font-bold px-1">{t.note}</Label>
                  <Textarea placeholder={t.note} className="bg-muted/30 border-none rounded-xl px-4 py-3 focus-visible:ring-1 focus-visible:ring-primary/50 resize-none h-32" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="ghost" onClick={() => setIsEditing(false)}>{t.cancel}</Button>
                <Button onClick={handleSave} className="bg-primary text-white px-8 rounded-full h-10 font-bold hover:bg-primary/90 active:scale-95 transition-all">{t.done}</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}