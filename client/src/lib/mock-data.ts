export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  bio?: string;
  phone?: string;
  username?: string;
}

export interface Chat {
  id: string;
  type: 'private' | 'group';
  name?: string; // For groups
  participants: string[]; // User IDs
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
  avatar?: string;
  pinned?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  type: 'text' | 'image' | 'file' | 'sticker';
  fileUrl?: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  replyTo?: string;
}

export const initialUsers: User[] = [
  {
    id: 'u1',
    name: 'Alex Skepy',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    status: 'online',
    bio: 'Building the future of messaging 🚀',
    phone: '+1 234 567 8900',
    username: '@alexskepy'
  },
  {
    id: 'u2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    status: 'online',
    bio: 'Digital Artist & Designer',
    username: '@sarahc'
  },
  {
    id: 'u3',
    name: 'Mike Ross',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    status: 'offline',
    bio: 'Lawyer at Pearson Specter',
    username: '@mikeross'
  },
  {
    id: 'u4',
    name: 'Emily Blunt',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    status: 'away',
    bio: 'Actress',
    username: '@emilyb'
  }
];

export const initialChats: Chat[] = [
  {
    id: 'c1',
    type: 'private',
    participants: ['u1', 'u2'],
    lastMessage: 'Hey! Did you check out the new design?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
    unreadCount: 2,
    avatar: initialUsers[1].avatar
  },
  {
    id: 'c2',
    type: 'private',
    participants: ['u1', 'u3'],
    lastMessage: 'Sure, let\'s meet tomorrow at 10.',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    unreadCount: 0,
    avatar: initialUsers[2].avatar
  },
  {
    id: 'c3',
    type: 'private',
    participants: ['u1', 'u4'],
    lastMessage: 'Sent a photo',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    unreadCount: 0,
    avatar: initialUsers[3].avatar
  }
];

export const initialMessages: Record<string, Message[]> = {
  'c1': [
    {
      id: 'm1',
      chatId: 'c1',
      senderId: 'u2',
      text: 'Hi Alex! How are things going with Skepy?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      status: 'read'
    },
    {
      id: 'm2',
      chatId: 'c1',
      senderId: 'u1',
      text: 'Hey Sarah! Going great, just implementing the new chat interface.',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString(),
      status: 'read'
    },
    {
      id: 'm3',
      chatId: 'c1',
      senderId: 'u2',
      text: 'That sounds awesome! Can\'t wait to see it.',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
      status: 'read'
    },
    {
      id: 'm4',
      chatId: 'c1',
      senderId: 'u2',
      text: 'I sent you some design assets earlier.',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
      status: 'delivered'
    },
    {
      id: 'm5',
      chatId: 'c1',
      senderId: 'u2',
      text: 'Hey! Did you check out the new design?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      status: 'delivered'
    }
  ],
  'c2': [
    {
      id: 'm6',
      chatId: 'c2',
      senderId: 'u3',
      text: 'Are we still on for the meeting?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      status: 'read'
    },
    {
      id: 'm7',
      chatId: 'c2',
      senderId: 'u1',
      text: 'Sure, let\'s meet tomorrow at 10.',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      status: 'read'
    }
  ]
};