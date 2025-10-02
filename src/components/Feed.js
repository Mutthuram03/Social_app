import React from 'react';
import Post from './Post';

const Feed = ({ posts, onLikePost, onSavePost, onPostClick }) => {
  return (
    <div className="feed">
      {posts.map(post => (
        <Post 
          key={post.id} 
          post={post} 
          onLike={() => onLikePost(post.id)}
          onSave={() => onSavePost(post.id)}
          onPostClick={onPostClick}
        />
      ))}
    </div>
  );
};

export default Feed;