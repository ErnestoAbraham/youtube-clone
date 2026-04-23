import React, { useState } from 'react';
import VideoCard from './VideoCard';
import './VideoGrid.css';

function VideoGrid() {
  const [videos] = useState([
    {
      id: 1,
      title: 'Cómo crear un sitio web con React',
      channel: 'DevWeb Academy',
      views: '125K',
      uploadedAt: 'Hace 2 días',
      thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      id: 2,
      title: 'Tutorial de JavaScript para principiantes',
      channel: 'Code Masters',
      views: '89K',
      uploadedAt: 'Hace 5 días',
      thumbnail: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      id: 3,
      title: 'Diseño Responsive con CSS Grid',
      channel: 'Frontend Pro',
      views: '234K',
      uploadedAt: 'Hace 1 semana',
      thumbnail: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      id: 4,
      title: 'Node.js y Express - Guía Completa',
      channel: 'Backend Stars',
      views: '156K',
      uploadedAt: 'Hace 3 días',
      thumbnail: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
    {
      id: 5,
      title: 'Bases de datos SQL desde cero',
      channel: 'Database Experts',
      views: '98K',
      uploadedAt: 'Hace 1 semana',
      thumbnail: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    },
    {
      id: 6,
      title: 'APIs RESTful con Python',
      channel: 'Python Academy',
      views: '112K',
      uploadedAt: 'Hace 4 días',
      thumbnail: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    },
    {
      id: 7,
      title: 'Git y GitHub - Control de versiones',
      channel: 'DevTools Pro',
      views: '201K',
      uploadedAt: 'Hace 2 semanas',
      thumbnail: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    },
    {
      id: 8,
      title: 'Vue.js 3 - Conceptos fundamentales',
      channel: 'Vue Mastery',
      views: '147K',
      uploadedAt: 'Hace 6 días',
      thumbnail: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
    },
    {
      id: 9,
      title: 'TypeScript avanzado',
      channel: 'TypeScript Guru',
      views: '87K',
      uploadedAt: 'Hace 3 días',
      thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      id: 10,
      title: 'Docker y Contenedores',
      channel: 'DevOps Masters',
      views: '178K',
      uploadedAt: 'Hace 1 semana',
      thumbnail: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
  ]);

  return (
    <main className="video-grid-container">
      <div className="filter-chips">
        <div className="chip active">Todos</div>
        <div className="chip">Programación</div>
        <div className="chip">Desarrollo Web</div>
        <div className="chip">Bases de datos</div>
        <div className="chip">DevOps</div>
        <div className="chip">Frontend</div>
        <div className="chip">Backend</div>
      </div>

      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </main>
  );
}

export default VideoGrid;
