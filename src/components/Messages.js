import React from 'react';

const Messages = () => {
  const conversations = [
    {
      id: 1,
      username: 'jane_smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616c0763850?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'Hey! How are you doing?',
      time: '2h',
      unread: true
    },
    {
      id: 2,
      username: 'travel_mike',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'That photo is amazing! 📸',
      time: '4h',
      unread: true
    },
    {
      id: 3,
      username: 'nature_lover',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'Thanks for sharing!',
      time: '1d',
      unread: false
    },
    {
      id: 4,
      username: 'city_explorer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'See you tomorrow!',
      time: '2d',
      unread: false
    },
    {
      id: 5,
      username: 'food_blogger',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'That recipe looks delicious',
      time: '3d',
      unread: false
    }
  ];

  return (
    <div className="messages-container">
      <div className="messages-header">
        <h2>Messages</h2>
        <button className="new-message-btn">✉️</button>
      </div>
      
      <div className="messages-list">
        {conversations.map(conversation => (
          <div key={conversation.id} className="message-item">
            <div className="message-avatar-container">
              <img 
                src={conversation.avatar} 
                alt={conversation.username}
                className="message-avatar"
              />
              {conversation.unread && <div className="message-unread-dot"></div>}
            </div>
            
            <div className="message-content">
              <div className="message-username">{conversation.username}</div>
              <div className="message-preview">
                {conversation.lastMessage}
              </div>
            </div>
            
            <div className="message-time">
              {conversation.time}
            </div>
          </div>
        ))}
      </div>
      
      <div className="message-input-area">
        <input 
          type="text" 
          placeholder="Search messages..."
          className="message-search"
        />
      </div>
    </div>
  );
};

export default Messages;