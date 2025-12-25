import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

export default function AuthPage() {
  const [username, setUsername] = useState('');
  const login = useStore(state => state.login);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm space-y-8 text-center"
      >
        <div className="space-y-2">
          <div className="w-24 h-24 bg-primary rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-primary/20">
             <span className="text-4xl font-bold text-white">S</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Skepy</h1>
          <p className="text-muted-foreground">Please enter your name or username to start chatting</p>
        </div>

        <div className="space-y-4">
          <Input 
            type="text" 
            placeholder="Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-12 bg-muted/50 border-none rounded-xl text-lg text-center focus-visible:ring-2 focus-visible:ring-primary"
            onKeyDown={(e) => e.key === 'Enter' && login(username)}
          />
          <Button 
            onClick={() => login(username)}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl text-lg font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Messaging
          </Button>
        </div>
      </motion.div>
    </div>
  );
}