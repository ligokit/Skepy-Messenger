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
  language: 'ru' | 'en';
  
  // Auth Mock
  login: (username: string) => void;
  logout: () => void;
  
  setActiveChat: (chatId: string | null) => void;
  sendMessage: (chatId: string, text: string, type?: 'text' | 'image' | 'file') => void;
  startCall: (type: 'audio' | 'video') => void;
  endCall: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
  updateUserContact: (userId: string, updates: Partial<User>) => void;
  toggleDarkMode: () => void;
  setLanguage: (lang: 'ru' | 'en') => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentUser: null,
  users: initialUsers,
  chats: initialChats,
  messages: initialMessages,
  activeChatId: null,
  isCallActive: false,
  callType: null,
  isDarkMode: true,
  language: 'ru', // Default to Russian as requested

  login: (username) => {
    let user = get().users.find(u => u.username === username || u.name.toLowerCase().includes(username.toLowerCase()));
    
    if (!user) {
      user = {
        id: `u-custom-${Date.now()}`,
        name: username,
        username: `@${username.toLowerCase().replace(/\s+/g, '')}`,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random`,
        status: 'online',
        phone: '+1 000 000 0000',
        bio: 'New Skepy user'
      };
      set(state => ({ users: [...state.users, user!] }));
    }
    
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
    currentUser: state.currentUser ? { ...state.currentUser, ...updates } : null,
    users: state.users.map(u => u.id === state.currentUser?.id ? { ...u, ...updates } : u)
  })),

  updateUserContact: (userId, updates) => set((state) => ({
    users: state.users.map(u => u.id === userId ? { ...u, ...updates } : u)
  })),

  toggleDarkMode: () => {
    const newMode = !get().isDarkMode;
    set({ isDarkMode: newMode });
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  setLanguage: (lang) => set({ language: lang })
}));