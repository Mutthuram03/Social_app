// Mock data for the application
export const mockUser = {
  id: 1,
  username: 'john_doe',
  name: 'John Doe',
  bio: '📸 Photography enthusiast\n🌍 Traveling the world\n☕ Coffee lover',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  followers: 1245,
  following: 567,
  website: 'https://johndoe.com'
};

export const mockStories = [
  {
    id: 1,
    username: 'Your Story',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    viewed: false,
    isOwn: true
  },
  {
    id: 2,
    username: 'jane_smith',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616c0763850?w=150&h=150&fit=crop&crop=face',
    viewed: false
  },
  {
    id: 3,
    username: 'travel_mike',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    viewed: true
  },
  {
    id: 4,
    username: 'nature_lover',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    viewed: false
  },
  {
    id: 5,
    username: 'city_explorer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    viewed: true
  }
];

export const mockPosts = [
  {
    id: 1,
    username: 'john_doe',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop',
    caption: 'Beautiful sunset at the beach! 🌅 Nothing beats this view.',
    likes: 142,
    liked: false,
    saved: false,
    comments: [
      { username: 'jane_smith', text: 'Absolutely stunning! 😍' },
      { username: 'travel_mike', text: 'Which beach is this?' }
    ],
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
  },
  {
    id: 2,
    username: 'jane_smith',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616c0763850?w=150&h=150&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1551334787-21e6bd3ab135?w=600&h=600&fit=crop',
    caption: 'Fresh breakfast to start the day right! 🥐☕ #foodie #breakfast',
    likes: 89,
    liked: true,
    saved: true,
    comments: [
      { username: 'food_lover', text: 'Recipe please! 🙏' },
      { username: 'john_doe', text: 'Looks delicious!' },
      { username: 'health_guru', text: 'Perfect way to start the day 💪' }
    ],
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
  },
  {
    id: 3,
    username: 'travel_mike',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=600&fit=crop',
    caption: 'Lost in the mountains 🏔️ Sometimes you need to disconnect to reconnect.',
    likes: 234,
    liked: false,
    saved: false,
    comments: [
      { username: 'nature_lover', text: 'This is breathtaking! 🌲' },
      { username: 'adventure_seeker', text: 'Where is this located?' }
    ],
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) // 8 hours ago
  },
  {
    id: 4,
    username: 'john_doe',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=600&fit=crop',
    caption: 'Coffee and code - the perfect combination ☕💻 #developer #coffee',
    likes: 76,
    liked: true,
    saved: false,
    comments: [
      { username: 'dev_life', text: 'The programmer life! 🚀' },
      { username: 'coffee_addict', text: 'What\'s your favorite coffee?' }
    ],
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000) // 12 hours ago
  },
  {
    id: 5,
    username: 'nature_lover',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=600&fit=crop',
    caption: 'Forest therapy session 🌲🍃 Nature is the best healer.',
    likes: 156,
    liked: false,
    saved: true,
    comments: [
      { username: 'mindful_soul', text: 'So peaceful 🧘‍♀️' },
      { username: 'eco_warrior', text: 'We need to protect our forests!' }
    ],
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    id: 6,
    username: 'city_explorer',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=600&fit=crop',
    caption: 'City lights never get old ✨🏙️ #citylife #architecture',
    likes: 198,
    liked: true,
    saved: false,
    comments: [
      { username: 'urban_explorer', text: 'Amazing shot! 📸' },
      { username: 'architect_pro', text: 'The composition is perfect!' },
      { username: 'night_owl', text: 'Night photography goals 🌃' }
    ],
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
  }
];

// Additional mock data for other users
export const mockUsers = [
  {
    id: 2,
    username: 'jane_smith',
    name: 'Jane Smith',
    bio: '🎨 Digital artist\n🌸 Flower enthusiast\n📍 New York',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616c0763850?w=150&h=150&fit=crop&crop=face',
    followers: 892,
    following: 234
  },
  {
    id: 3,
    username: 'travel_mike',
    name: 'Mike Johnson',
    bio: '✈️ Travel blogger\n📷 Adventure photographer\n🎒 Always exploring',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    followers: 3421,
    following: 456
  },
  {
    id: 4,
    username: 'nature_lover',
    name: 'Sarah Wilson',
    bio: '🌿 Nature photographer\n🦋 Wildlife conservation\n🏕️ Outdoor enthusiast',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    followers: 2156,
    following: 789
  },
  {
    id: 5,
    username: 'city_explorer',
    name: 'Alex Chen',
    bio: '🏙️ Urban photographer\n🏗️ Architecture lover\n📍 San Francisco',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    followers: 1678,
    following: 345
  }
];