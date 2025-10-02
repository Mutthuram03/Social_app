# SocialApp - Instagram-Inspired Social Media Application

A modern, responsive social media web application built with React that provides core Instagram-like functionality.

## 🌟 Features

### Mandatory Features
- **User Feed Page**: Browse through posts with images and captions
- **Profile Section**: View user profiles with name, bio, and uploaded posts

### Additional Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Posts**: Like/unlike posts with real-time updates
- **Modern UI**: Clean, Instagram-inspired design
- **Navigation**: Easy switching between Feed and Profile pages
- **Post Timestamps**: Shows when posts were created
- **User Statistics**: Display follower/following counts and post counts

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## 📱 Usage

### Navigation
- **Home**: View the main feed with posts from all users
- **Profile**: View your profile with your posts and bio information

### Feed Page
- Scroll through posts from various users
- Click the heart icon to like/unlike posts
- View post captions, likes count, and timestamps
- Responsive grid layout that adapts to screen size

### Profile Page
- View user information including avatar, username, and bio
- See statistics: posts count, followers, and following
- Browse user's posts in a grid layout
- Responsive design for mobile and desktop

## 🛠️ Technology Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router DOM 6.8.0
- **Styling**: Pure CSS with modern design patterns
- **Icons**: Emoji-based icons for simplicity
- **Images**: Unsplash API for high-quality placeholder images

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   ├── Feed.js            # Main feed page
│   ├── Post.js            # Individual post component
│   └── Profile.js         # User profile page
├── data/
│   └── mockData.js        # Sample data for posts and users
├── App.js                 # Main application component
├── index.js               # Application entry point
└── index.css              # Global styles and responsive design
```

## 🎨 Design Features

- **Instagram-inspired UI**: Clean, modern interface similar to Instagram
- **Responsive Grid**: Posts adapt to different screen sizes
- **Hover Effects**: Interactive elements with smooth transitions
- **Mobile-first**: Optimized for mobile devices with desktop enhancements
- **Typography**: System fonts for optimal readability across platforms

## 🔧 Customization

### Adding New Posts
Edit `src/data/mockData.js` to add new posts to the `mockPosts` array:

```javascript
{
  id: 7,
  username: 'your_username',
  userAvatar: 'your_avatar_url',
  image: 'your_image_url',
  caption: 'Your caption here',
  likes: 0,
  liked: false,
  timestamp: new Date()
}
```

### Modifying User Profile
Update the `mockUser` object in `src/data/mockData.js`:

```javascript
export const mockUser = {
  username: 'your_username',
  name: 'Your Name',
  bio: 'Your bio here',
  avatar: 'your_avatar_url',
  followers: 1000,
  following: 500,
  website: 'https://yourwebsite.com'
};
```

### Styling
All styles are contained in `src/index.css`. Key style sections:
- Global styles and resets
- Navigation styles
- Post component styles
- Profile component styles
- Responsive media queries

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Desktop**: Full layout with sidebar
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Stacked layout, hidden sidebar, full-width posts

## 🚀 Future Enhancements

Potential features for future development:
- User authentication and login
- Upload new posts functionality
- Comments system
- Stories feature
- Direct messaging
- Search functionality
- Follow/unfollow users
- Real-time notifications
- Backend integration
- Database integration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help with the application, please feel free to reach out or create an issue in the repository.

---

**Built with ❤️ using React**