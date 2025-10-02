import React, { useState } from 'react';

const PostModal = ({ post, isOpen, onClose, onLike, onSave }) => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(post?.comments || []);

  if (!isOpen || !post) return null;

  const formatTime = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInHours = Math.floor((now - postTime) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d`;
    
    return postTime.toLocaleDateString();
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      const newComment = {
        username: 'john_doe', // Current user
        text: comment.trim()
      };
      setComments([...comments, newComment]);
      setComment('');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-layout">
          {/* Image Section */}
          <div className="modal-image-section">
            <img 
              src={post.image} 
              alt="Post content"
              className="modal-image"
            />
          </div>
          
          {/* Content Section */}
          <div className="modal-content-section">
            {/* Header */}
            <div className="modal-header">
              <img 
                src={post.userAvatar} 
                alt={post.username}
                className="modal-avatar"
              />
              <span className="modal-username">{post.username}</span>
              <button className="modal-options">•••</button>
            </div>
            
            {/* Comments Area */}
            <div className="modal-comments-area">
              {/* Original Caption */}
              <div className="modal-caption">
                <img 
                  src={post.userAvatar} 
                  alt={post.username}
                  className="comment-avatar"
                />
                <div className="comment-content">
                  <span className="comment-username">{post.username}</span>
                  <span className="comment-text">{post.caption}</span>
                  <div className="comment-time">{formatTime(post.timestamp)}</div>
                </div>
              </div>
              
              {/* Comments List */}
              <div className="modal-comments-list">
                {comments.map((comment, index) => (
                  <div key={index} className="modal-comment">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" 
                      alt={comment.username}
                      className="comment-avatar"
                    />
                    <div className="comment-content">
                      <span className="comment-username">{comment.username}</span>
                      <span className="comment-text">{comment.text}</span>
                      <div className="comment-actions">
                        <span className="comment-time">2m</span>
                        <button className="comment-like">♡</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Actions Section */}
            <div className="modal-actions">
              <div className="modal-action-buttons">
                <button 
                  className={`modal-action-btn ${post.liked ? 'liked' : ''}`}
                  onClick={onLike}
                >
                  {post.liked ? '❤️' : '🤍'}
                </button>
                <button className="modal-action-btn">💬</button>
                <button className="modal-action-btn">📤</button>
                <button 
                  className={`modal-action-btn ${post.saved ? 'saved' : ''}`}
                  onClick={onSave}
                >
                  {post.saved ? '🔖' : '📌'}
                </button>
              </div>
              
              <div className="modal-likes">
                {post.likes} likes
              </div>
              
              <div className="modal-time">
                {formatTime(post.timestamp)}
              </div>
            </div>
            
            {/* Add Comment */}
            <div className="modal-add-comment">
              <form onSubmit={handleCommentSubmit} className="modal-comment-form">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="modal-comment-input"
                />
                {comment.trim() && (
                  <button type="submit" className="modal-comment-submit">Post</button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostModal;