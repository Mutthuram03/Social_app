import React from 'react';

const Stories = ({ stories }) => {
  return (
    <div className="stories-container">
      <div className="stories-scroll">
        {stories.map(story => (
          <div key={story.id} className="story-item">
            <div className={`story-avatar-container ${story.viewed ? 'viewed' : 'unviewed'}`}>
              <img 
                src={story.avatar} 
                alt={story.username}
                className="story-avatar"
              />
            </div>
            <span className="story-username">{story.username}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;