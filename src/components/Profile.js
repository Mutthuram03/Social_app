import React from 'react';

const Profile = ({ user, posts, onPostClick }) => {
  return (
    <div className="container">
      <div className="profile-header">
        <img 
          src={user.avatar} 
          alt={user.username}
          className="profile-avatar"
        />
        <div className="profile-info">
          <h1 className="profile-username">{user.username}</h1>
          
          <div className="profile-stats">
            <div className="profile-stat">
              <strong>{posts.length}</strong> posts
            </div>
            <div className="profile-stat">
              <strong>{user.followers.toLocaleString()}</strong> followers
            </div>
            <div className="profile-stat">
              <strong>{user.following}</strong> following
            </div>
          </div>
          
          <div className="profile-bio">
            <div className="profile-name">{user.name}</div>
            <div>{user.bio}</div>
            {user.website && (
              <div>
                <a 
                  href={user.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: '#00376b', textDecoration: 'none' }}
                >
                  {user.website}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="profile-posts">
        {posts.map(post => (
          <div 
            key={post.id} 
            className="profile-post-item"
            onClick={() => onPostClick && onPostClick(post)}
          >
            <img 
              src={post.image} 
              alt={`Post by ${post.username}`}
            />
            <div className="profile-post-overlay">
              <div className="profile-post-stats">
                <span>❤️ {post.likes}</span>
                <span>💬 {post.comments?.length || 0}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {posts.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          color: '#8e8e8e'
        }}>
          <h3>No posts yet</h3>
          <p>Start sharing your moments!</p>
        </div>
      )}
    </div>
  );
};

export default Profile;