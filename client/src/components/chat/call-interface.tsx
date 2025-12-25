import { useStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Video, Mic, MicOff, VideoOff, PhoneOff } from 'lucide-react';
import { useState } from 'react';

export function CallInterface() {
  const { isCallActive, callType, endCall, activeChatId, chats, users, currentUser } = useStore();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const activeChat = chats.find(c => c.id === activeChatId);
  const peerId = activeChat?.participants.find(p => p !== currentUser?.id);
  const peer = users.find(u => u.id === peerId);

  if (!peer || !currentUser) return null;

  return (
    <AnimatePresence>
      {isCallActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, y: 100 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div className="bg-card w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative">
            {/* Background pattern or blur of user avatar */}
            <div className="absolute inset-0 opacity-20">
              <img src={peer.avatar} className="w-full h-full object-cover blur-xl" />
            </div>

            <div className="relative z-10 flex flex-col items-center py-12 px-6">
              <motion.div 
                animate={{ 
                  boxShadow: "0 0 0 0 rgba(59, 130, 246, 0)",
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2 
                }}
                className="relative mb-6"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-card shadow-xl">
                  <img src={peer.avatar} alt={peer.name} className="w-full h-full object-cover" />
                </div>
                {callType === 'audio' && (
                  <div className="absolute -bottom-2 -right-2 bg-green-500 p-2 rounded-full border-4 border-card">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                )}
              </motion.div>

              <h2 className="text-2xl font-bold mb-2">{peer.name}</h2>
              <p className="text-muted-foreground mb-12 animate-pulse">
                {callType === 'video' ? 'Video calling...' : 'Calling...'}
              </p>

              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-4 rounded-full transition-all ${isMuted ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                
                <button 
                  onClick={endCall}
                  className="p-5 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-red-500/30 hover:scale-110 transition-all"
                >
                  <PhoneOff className="w-8 h-8" />
                </button>

                {callType === 'video' && (
                  <button 
                    onClick={() => setIsVideoOff(!isVideoOff)}
                    className={`p-4 rounded-full transition-all ${isVideoOff ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                  >
                    {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}