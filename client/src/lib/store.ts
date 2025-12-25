import { create } from 'zustand';
import { initialChats, initialMessages, initialUsers, User, Chat, Message } from './mock-data';

interface AppState {
  currentUser: User | null;
  users: User[];
  chats: Chat[];
  messages: Record<string, Message[]>;
  activeChatId: string | null;
  isCallActive: boolean;
  callType: 'audio' | 'video' | null;
  isDarkMode: boolean;
  
  // Auth Mock
  login: (username: string) => void;
  logout: () => void;
  
  setActiveChat: (chatId: string | null) => void;
  sendMessage: (chatId: string, text: string, type?: 'text' | 'image' | 'file') => void;
  startCall: (type: 'audio' | 'video') => void;
  endCall: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
  toggleDarkMode: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentUser: null, // Start logged out for mockup auth
  users: initialUsers,
  chats: initialChats,
  messages: initialMessages,
  activeChatId: null,
  isCallActive: false,
  callType: null,
  isDarkMode: true, // Default to dark mode as per Telegram screenshot

  login: (username) => {
    const user = initialUsers.find(u => u.username === username || u.name.toLowerCase().includes(username.toLowerCase())) || initialUsers[0];
    set({ currentUser: user });
  },
  
  logout: () => set({ currentUser: null, activeChatId: null }),

  setActiveChat: (chatId) => set({ activeChatId: chatId }),

  sendMessage: (chatId, text, type = 'text') => {
    const user = get().currentUser;
    if (!user) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      chatId,
      senderId: user.id,
      text,
      type,
      timestamp: new Date().toISOString(),
      status: 'sent'
    };

    set((state) => {
      const chatMessages = state.messages[chatId] || [];
      return {
        messages: {
          ...state.messages,
          [chatId]: [...chatMessages, newMessage]
        },
        chats: state.chats.map(c => 
          c.id === chatId 
            ? { ...c, lastMessage: type === 'image' ? '📷 Image' : text, lastMessageTime: new Date().toISOString(), unreadCount: 0 } 
            : c
        )
      };
    });
  },

  startCall: (type) => set({ isCallActive: true, callType: type }),
  endCall: () => set({ isCallActive: false, callType: null }),
  
  updateUserProfile: (updates) => set((state) => ({
    currentUser: state.currentUser ? { ...state.currentUser, ...updates } : null
  })),

  toggleDarkMode: () => {
    const newMode = !get().isDarkMode;
    set({ isDarkMode: newMode });
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}));