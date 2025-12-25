import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Camera, User, Phone, AtSign, Globe } from 'lucide-react';

export function SettingsDialog({ children, open, onOpenChange }: { children?: React.ReactNode, open?: boolean, onOpenChange?: (open: boolean) => void }) {
  const { currentUser, updateUserProfile } = useStore();
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [username, setUsername] = useState(currentUser?.username || '');
  const [internalOpen, setInternalOpen] = useState(false);

  const isOpen = open !== undefined ? open : internalOpen;
  const setIsOpen = onOpenChange !== undefined ? onOpenChange : setInternalOpen;

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setBio(currentUser.bio || '');
      setUsername(currentUser.username || '');
    }
  }, [currentUser, isOpen]);

  if (!currentUser) return null;

  const handleSave = () => {
    updateUserProfile({ name, bio, username });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {children && (
        <DialogTrigger asChild>
          {children}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden bg-background border-none shadow-2xl">
        <div className="relative h-32 bg-primary/10">
          <div className="absolute -bottom-10 left-6">
            <div className="relative group cursor-pointer">
              <img 
                src={currentUser.avatar} 
                alt="Profile" 
                className="w-24 h-24 rounded-full border-4 border-background object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="px-6 pt-12 pb-6 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Edit Profile</h2>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
              Save
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-primary font-medium flex items-center gap-2">
                <User className="w-4 h-4" /> Name
              </Label>
              <Input 
                id="name" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className="text-primary font-medium flex items-center gap-2">
                <AtSign className="w-4 h-4" /> Username
              </Label>
              <Input 
                id="username" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio" className="text-primary font-medium flex items-center gap-2">
                <Globe className="w-4 h-4" /> Bio
              </Label>
              <Textarea 
                id="bio" 
                value={bio} 
                onChange={(e) => setBio(e.target.value)} 
                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent resize-none min-h-[80px]"
              />
              <p className="text-xs text-muted-foreground">
                Any details such as age, occupation or city.
              </p>
            </div>
            
            <div className="pt-4">
               <div className="flex items-center gap-3 text-muted-foreground p-3 hover:bg-muted rounded-lg cursor-pointer transition-colors">
                  <Phone className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{currentUser.phone}</p>
                    <p className="text-xs">Tap to change phone number</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}