import React, { useState } from 'react';

const Post = ({ post, onLike, onSave, onPostClick }) => {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');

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
      // Here you would typically add the comment to the post
      console.log('Comment added:', comment);
      setComment('');
    }
  };

  return (
    <div className="post">
      <div className="post-header">
        <img 
          src={post.userAvatar} 
          alt={post.username}
          className="post-avatar"
        />
        <a href="#" className="post-username">{post.username}</a>
        <button className="post-options">•••</button>
      </div>
      
      <img 
        src={post.image} 
        alt="Post content"
        className="post-image"
        onDoubleClick={onLike}
        onClick={() => onPostClick && onPostClick(post)}
      />
      
      <div className="post-actions">
        <div className="post-actions-left">
          <button 
            className={`action-btn ${post.liked ? 'liked' : ''}`}
            onClick={onLike}
          >
            {post.liked ? '❤️' : '🤍'}
          </button>
          <button 
            className="action-btn"
            onClick={() => setShowComments(!showComments)}
          >
            💬
          </button>
          <button className="action-btn">📤</button>
        </div>
        <button 
          className={`action-btn ${post.saved ? 'saved' : ''}`}
          onClick={onSave}
        >
          {post.saved ? '🔖' : '📌'}
        </button>
      </div>
      
      <div className="post-likes">
        {post.likes} {post.likes === 1 ? 'like' : 'likes'}
      </div>
      
      <div className="post-caption">
        <span className="username">{post.username}</span>
        {post.caption}
      </div>
      
      {post.comments && post.comments.length > 0 && (
        <div className="post-comments-preview">
          <button 
            className="view-comments-btn"
            onClick={() => setShowComments(!showComments)}
          >
            View all {post.comments.length} comments
          </button>
        </div>
      )}
      
      {showComments && post.comments && (
        <div className="post-comments">
          {post.comments.map((comment, index) => (
            <div key={index} className="comment">
              <span className="comment-username">{comment.username}</span>
              <span className="comment-text">{comment.text}</span>
            </div>
          ))}
        </div>
      )}
      
      <div className="post-time">
        {formatTime(post.timestamp)}
      </div>
      
      <div className="add-comment">
        <form onSubmit={handleCommentSubmit} className="comment-form">
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="comment-input"
          />
          {comment.trim() && (
            <button type="submit" className="comment-submit">Post</button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Post;