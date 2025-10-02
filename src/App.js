import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Profile from './components/Profile';
import Explore from './components/Explore';
import Messages from './components/Messages';
import Notifications from './components/Notifications';
import Stories from './components/Stories';
import Sidebar from './components/Sidebar';
import PostModal from './components/PostModal';
import CreatePostModal from './components/CreatePostModal';
import { mockPosts, mockUser, mockStories } from './data/mockData';

function App() {
  const [posts, setPosts] = useState(mockPosts);
  const [user, setUser] = useState(mockUser);
  const [stories] = useState(mockStories);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleLikePost = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSavePost = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, saved: !post.saved }
        : post
    ));
    // Update selected post if it's the same one
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost({ ...selectedPost, saved: !selectedPost.saved });
    }
  };

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setIsPostModalOpen(true);
  };

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleModalLike = () => {
    if (selectedPost) {
      handleLikePost(selectedPost.id);
      setSelectedPost({
        ...selectedPost,
        liked: !selectedPost.liked,
        likes: selectedPost.liked ? selectedPost.likes - 1 : selectedPost.likes + 1
      });
    }
  };

  const handleModalSave = () => {
    if (selectedPost) {
      handleSavePost(selectedPost.id);
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onCreateClick={() => setIsCreateModalOpen(true)} />
        <Routes>
          <Route 
            path="/" 
            element={
              <div className="main-layout">
                <div className="feed-container">
                  <Stories stories={stories} />
                  <Feed posts={posts} onLikePost={handleLikePost} onSavePost={handleSavePost} onPostClick={handlePostClick} />
                </div>
                <Sidebar user={user} />
              </div>
            } 
          />
          <Route 
            path="/explore" 
            element={<Explore />} 
          />
          <Route 
            path="/messages" 
            element={<Messages />} 
          />
          <Route 
            path="/notifications" 
            element={<Notifications />} 
          />
          <Route 
            path="/profile" 
            element={<Profile user={user} posts={posts.filter(post => post.username === user.username)} onPostClick={handlePostClick} />} 
          />
        </Routes>
        
        <PostModal
          post={selectedPost}
          isOpen={isPostModalOpen}
          onClose={() => setIsPostModalOpen(false)}
          onLike={handleModalLike}
          onSave={handleModalSave}
        />
        
        <CreatePostModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onCreatePost={handleCreatePost}
        />
      </div>
    </Router>
  );
}

export default App;