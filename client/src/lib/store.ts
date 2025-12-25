import { create } from 'zustand';
import { initialChats, initialMessages, initialUsers, User, Chat, Message } from './mock-data';

interface AppState {
  currentUser: User;
  users: User[];
  chats: Chat[];
  messages: Record<string, Message[]>; // chat_id -> messages
  activeChatId: string | null;
  isCallActive: boolean;
  callType: 'audio' | 'video' | null;
  
  setActiveChat: (chatId: string | null) => void;
  sendMessage: (chatId: string, text: string, type?: 'text' | 'image' | 'file') => void;
  startCall: (type: 'audio' | 'video') => void;
  endCall: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentUser: initialUsers[0], // Logged in as the first user
  users: initialUsers,
  chats: initialChats,
  messages: initialMessages,
  activeChatId: null,
  isCallActive: false,
  callType: null,

  setActiveChat: (chatId) => set({ activeChatId: chatId }),

  sendMessage: (chatId, text, type = 'text') => {
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      chatId,
      senderId: get().currentUser.id,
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
    currentUser: { ...state.currentUser, ...updates }
  }))
}));