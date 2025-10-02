import React, { useState } from 'react';

const CreatePostModal = ({ isOpen, onClose, onCreatePost }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [caption, setCaption] = useState('');
  const [step, setStep] = useState(1); // 1: select image, 2: add caption

  if (!isOpen) return null;

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        setStep(2);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = () => {
    if (selectedImage && caption.trim()) {
      const newPost = {
        id: Date.now(),
        username: 'john_doe',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        image: imagePreview,
        caption: caption.trim(),
        likes: 0,
        liked: false,
        saved: false,
        comments: [],
        timestamp: new Date()
      };
      onCreatePost(newPost);
      handleClose();
    }
  };

  const handleClose = () => {
    setSelectedImage(null);
    setImagePreview('');
    setCaption('');
    setStep(1);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="create-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="create-modal-header">
          <button className="create-modal-back" onClick={step === 2 ? () => setStep(1) : handleClose}>
            {step === 2 ? '←' : '×'}
          </button>
          <h3 className="create-modal-title">
            {step === 1 ? 'Create new post' : 'New post'}
          </h3>
          {step === 2 && (
            <button 
              className="create-modal-share"
              onClick={handleCreatePost}
              disabled={!caption.trim()}
            >
              Share
            </button>
          )}
        </div>

        <div className="create-modal-body">
          {step === 1 ? (
            <div className="image-upload-section">
              <div className="upload-icon">📷</div>
              <h4>Drag photos and videos here</h4>
              <label htmlFor="image-upload" className="upload-button">
                Select from computer
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          ) : (
            <div className="create-post-layout">
              <div className="create-image-section">
                <img 
                  src={imagePreview} 
                  alt="Selected" 
                  className="create-image-preview"
                />
              </div>
              <div className="create-caption-section">
                <div className="create-user-info">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                    alt="john_doe"
                    className="create-user-avatar"
                  />
                  <span className="create-username">john_doe</span>
                </div>
                <textarea
                  placeholder="Write a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="create-caption-input"
                  maxLength={2200}
                />
                <div className="create-caption-counter">
                  {caption.length}/2,200
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;