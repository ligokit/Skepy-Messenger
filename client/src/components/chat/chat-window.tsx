import { useRef, useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { 
  Phone, Video, MoreVertical, Paperclip, Send, Smile, 
  ArrowLeft, Check, CheckCheck 
} from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContactInfoDialog } from './contact-info-dialog';

export function ChatWindow({ className }: { className?: string }) {
  const { 
    activeChatId, 
    messages, 
    users, 
    currentUser, 
    setActiveChat, 
    sendMessage,
    startCall,
    language
  } = useStore();
  
  const [inputText, setInputText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeMessages = activeChatId ? messages[activeChatId] || [] : [];
  
  const chat = useStore(state => state.chats.find(c => c.id === activeChatId));
  const otherParticipantId = chat?.participants.find(p => p !== currentUser?.id);
  const otherParticipant = users.find(u => u.id === otherParticipantId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages, activeChatId]);

  const handleSend = () => {
    if (!inputText.trim() || !activeChatId) return;
    sendMessage(activeChatId, inputText);
    setInputText('');
    setShowEmojiPicker(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!currentUser) return null;

  if (!activeChatId || !otherParticipant) {
    return (
      <div className={cn("flex flex-col items-center justify-center h-full text-muted-foreground bg-muted/20", className)}>
        <div className="bg-primary/10 p-6 rounded-full mb-4">
          <Send className="w-12 h-12 text-primary" />
        </div>
        <p className="text-lg font-medium">{language === 'ru' ? 'Выберите чат, чтобы начать общение' : 'Select a chat to start messaging'}</p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col h-full bg-background relative", className)}>
      <ContactInfoDialog 
        user={otherParticipant} 
        open={showContactInfo} 
        onOpenChange={setShowContactInfo} 
      />
      
      {/* Header */}
      <div className="h-20 border-b px-6 flex items-center justify-between bg-card/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setActiveChat(null)}
            className="md:hidden p-2 hover:bg-muted rounded-full -ml-2 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          <div className="relative cursor-pointer group" onClick={() => setShowContactInfo(true)}>
            <img 
              src={otherParticipant.avatar} 
              alt={otherParticipant.name}
              className="w-14 h-14 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105"
            />
            {otherParticipant.status === 'online' && (
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-card rounded-full" />
            )}
          </div>
          
          <div className="cursor-pointer py-1" onClick={() => setShowContactInfo(true)}>
            <h2 className="font-bold text-lg md:text-xl leading-tight hover:text-primary transition-colors">
              {otherParticipant.name}
            </h2>
            <span className="text-sm text-muted-foreground font-medium">
              {otherParticipant.status === 'online' ? (language === 'ru' ? 'В сети' : 'Online') : (language === 'ru' ? 'был(а) недавно' : 'last seen recently')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={() => startCall('audio')}
            className="p-3 hover:bg-muted rounded-full text-muted-foreground hover:text-primary transition-all active:scale-90"
          >
            <Phone className="w-6 h-6" />
          </button>
          <button 
            onClick={() => startCall('video')}
            className="p-3 hover:bg-muted rounded-full text-muted-foreground hover:text-primary transition-all active:scale-90"
          >
            <Video className="w-6 h-6" />
          </button>
          <button className="p-3 hover:bg-muted rounded-full text-muted-foreground hover:text-primary transition-all active:scale-90">
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/5 custom-scrollbar">
        {activeMessages.map((msg, idx) => {
          const isMe = msg.senderId === currentUser.id;
          const showAvatar = !isMe && (idx === activeMessages.length - 1 || activeMessages[idx + 1]?.senderId !== msg.senderId);
          
          return (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "flex w-full max-w-[85%] md:max-w-[70%] gap-2",
                isMe ? "ml-auto justify-end" : ""
              )}
            >
              {!isMe && (
                <div className="w-8 shrink-0 flex items-end">
                  {showAvatar && (
                    <img 
                      src={otherParticipant.avatar} 
                      className="w-8 h-8 rounded-full mb-1 cursor-pointer hover:opacity-80 transition-opacity" 
                      onClick={() => setShowContactInfo(true)}
                    />
                  )}
                </div>
              )}
              
              <div className={cn(
                "relative px-4 py-2 shadow-sm",
                isMe 
                  ? "bg-[var(--chat-bubble-me)] text-foreground rounded-2xl rounded-tr-sm" 
                  : "bg-[var(--chat-bubble-peer)] text-foreground rounded-2xl rounded-tl-sm"
              )}>
                {msg.type === 'image' ? (
                  <img src={msg.fileUrl} alt="Attachment" className="max-w-full rounded-lg" />
                ) : (
                  <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                )}
                
                <div className="flex items-center justify-end gap-1 mt-1 opacity-60">
                  <span className="text-[10px] font-medium">
                    {format(new Date(msg.timestamp), 'HH:mm')}
                  </span>
                  {isMe && (
                    <span>
                      {msg.status === 'read' ? (
                        <CheckCheck className="w-3 h-3 text-blue-500" />
                      ) : (
                        <Check className="w-3 h-3" />
                      )}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background border-t">
        <div className="flex items-end gap-2 bg-muted/30 p-2 rounded-2xl border focus-within:border-primary/50 focus-within:bg-background focus-within:shadow-md transition-all duration-200">
          <button 
            className="p-2 text-muted-foreground hover:text-primary transition-colors shrink-0"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          >
            <Smile className="w-6 h-6" />
          </button>
          
          <AnimatePresence>
            {showEmojiPicker && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="absolute bottom-20 left-4 z-50 shadow-2xl rounded-xl overflow-hidden"
              >
                <EmojiPicker 
                  onEmojiClick={(emojiData) => setInputText(prev => prev + emojiData.emoji)}
                  width={300}
                  height={400}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={language === 'ru' ? 'Сообщение...' : 'Message...'}
            className="flex-1 bg-transparent border-none outline-none resize-none py-2.5 max-h-32 text-sm md:text-base"
            rows={1}
            style={{ minHeight: '44px' }}
          />
          
          <button 
            className="p-2 text-muted-foreground hover:text-primary transition-colors shrink-0"
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip className="w-5 h-5" />
          </button>
          <input type="file" ref={fileInputRef} className="hidden" />
          
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={cn(
              "p-2 rounded-xl transition-all duration-200 shrink-0",
              inputText.trim() 
                ? "bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 hover:scale-105" 
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}