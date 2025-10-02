import React from 'react';

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      type: 'like',
      username: 'jane_smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616c0763850?w=150&h=150&fit=crop&crop=face',
      message: 'liked your photo.',
      time: '2m',
      postImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      type: 'follow',
      username: 'travel_mike',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      message: 'started following you.',
      time: '5m',
      postImage: null
    },
    {
      id: 3,
      type: 'comment',
      username: 'nature_lover',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      message: 'commented: "Beautiful sunset! 🌅"',
      time: '10m',
      postImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop'
    },
    {
      id: 4,
      type: 'like',
      username: 'city_explorer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
      message: 'liked your photo.',
      time: '1h',
      postImage: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=100&h=100&fit=crop'
    },
    {
      id: 5,
      type: 'follow',
      username: 'food_blogger',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
      message: 'started following you.',
      time: '2h',
      postImage: null
    },
    {
      id: 6,
      type: 'like',
      username: 'photo_enthusiast',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      message: 'liked your photo.',
      time: '3h',
      postImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop'
    },
    {
      id: 7,
      type: 'comment',
      username: 'adventure_seeker',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop&crop=face',
      message: 'commented: "Where is this place?"',
      time: '5h',
      postImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=100&h=100&fit=crop'
    }
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return '❤️';
      case 'comment':
        return '💬';
      case 'follow':
        return '👤';
      default:
        return '📱';
    }
  };

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h2>Activity</h2>
      </div>
      
      <div className="notifications-tabs">
        <button className="notification-tab active">You</button>
        <button className="notification-tab">Following</button>
      </div>
      
      <div className="notifications-list">
        {notifications.map(notification => (
          <div key={notification.id} className="notification-item">
            <div className="notification-avatar-container">
              <img 
                src={notification.avatar} 
                alt={notification.username}
                className="notification-avatar"
              />
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
            </div>
            
            <div className="notification-content">
              <div className="notification-text">
                <span className="notification-username">{notification.username}</span>{' '}
                {notification.message}
              </div>
              <div className="notification-time">{notification.time}</div>
            </div>
            
            {notification.postImage && (
              <div className="notification-post">
                <img 
                  src={notification.postImage} 
                  alt="Post"
                  className="notification-post-image"
                />
              </div>
            )}
            
            {notification.type === 'follow' && (
              <button className="follow-back-btn">Follow</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;