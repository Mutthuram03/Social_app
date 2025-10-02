import React from 'react';

const Sidebar = ({ user }) => {
  const suggestions = [
    {
      id: 1,
      username: 'sarah_photographer',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      followedBy: 'jane_smith'
    },
    {
      id: 2,
      username: 'travel_enthusiast',
      name: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop&crop=face',
      followedBy: 'travel_mike'
    },
    {
      id: 3,
      username: 'food_blogger',
      name: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      followedBy: 'nature_lover'
    }
  ];

  return (
    <div className="sidebar">
      {/* User Profile Card */}
      <div className="sidebar-user-card">
        <img 
          src={user.avatar} 
          alt={user.username}
          className="sidebar-user-avatar"
        />
        <div className="sidebar-user-info">
          <span className="sidebar-username">{user.username}</span>
          <span className="sidebar-name">{user.name}</span>
        </div>
        <button className="sidebar-switch-btn">Switch</button>
      </div>

      {/* Suggestions */}
      <div className="suggestions-section">
        <div className="suggestions-header">
          <span className="suggestions-title">Suggestions For You</span>
          <button className="suggestions-see-all">See All</button>
        </div>
        
        <div className="suggestions-list">
          {suggestions.map(suggestion => (
            <div key={suggestion.id} className="suggestion-item">
              <img 
                src={suggestion.avatar} 
                alt={suggestion.username}
                className="suggestion-avatar"
              />
              <div className="suggestion-info">
                <span className="suggestion-username">{suggestion.username}</span>
                <span className="suggestion-followed-by">Followed by {suggestion.followedBy}</span>
              </div>
              <button className="suggestion-follow-btn">Follow</button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="footer-links">
          <a href="#">About</a> • <a href="#">Help</a> • <a href="#">Press</a> • <a href="#">API</a> • 
          <a href="#">Jobs</a> • <a href="#">Privacy</a> • <a href="#">Terms</a> • 
          <a href="#">Locations</a> • <a href="#">Language</a>
        </div>
        <div className="footer-copyright">
          © 2025 SOCIALAPP FROM SAARVIN
        </div>
      </div>
    </div>
  );
};

export default Sidebar;