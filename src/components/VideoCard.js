import React, { useState } from 'react';
import { FiMoreVertical } from 'react-icons/fi';
import './VideoCard.css';

function VideoCard({ video }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="video-card" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="video-thumbnail" style={{ background: video.thumbnail }}>
        <div className="video-duration">12:34</div>
        {hovered && <div className="video-hover-overlay">Reproducir</div>}
      </div>

      <div className="video-info">
        <div className="video-avatar"></div>
        <div className="video-details">
          <h3 className="video-title">{video.title}</h3>
          <p className="video-channel">{video.channel}</p>
          <p className="video-meta">
            {video.views} vistas • {video.uploadedAt}
          </p>
        </div>
        <button className="video-menu-btn">
          <FiMoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}

export default VideoCard;
