import React from 'react';
import { FiHome, FiCompass, FiPlay, FiMusic, FiFileText, FiTrendingUp, FiClock, FiVideo, FiRadio } from 'react-icons/fi';
import './Sidebar.css';

function Sidebar({ isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <nav className="nav-primary">
        <div className="nav-item active">
          <FiHome size={20} />
          <span>Inicio</span>
        </div>
        <div className="nav-item">
          <FiCompass size={20} />
          <span>Explorar</span>
        </div>
        <div className="nav-item">
          <FiPlay size={20} />
          <span>Suscripciones</span>
        </div>
      </nav>

      <div className="divider"></div>

      <nav className="nav-secondary">
        <div className="nav-label">Tu biblioteca</div>
        <div className="nav-item">
          <FiClock size={20} />
          <span>Historial</span>
        </div>
        <div className="nav-item">
          <FiVideo size={20} />
          <span>Tus vídeos</span>
        </div>
        <div className="nav-item">
          <FiMusic size={20} />
          <span>Música</span>
        </div>
      </nav>

      <div className="divider"></div>

      <nav className="nav-secondary">
        <div className="nav-label">Explorar</div>
        <div className="nav-item">
          <FiTrendingUp size={20} />
          <span>Tendencias</span>
        </div>
        <div className="nav-item">
          <FiMusic size={20} />
          <span>Música</span>
        </div>
        <div className="nav-item">
          <FiFileText size={20} />
          <span>Noticias</span>
        </div>
        <div className="nav-item">
          <FiRadio size={20} />
          <span>En directo</span>
        </div>
      </nav>

      <div className="divider"></div>

      <div className="sidebar-footer">
        <small>Acerca de Prensa Copyright Contactar Creadores Publicidad Desarrolladores</small>
        <small style={{ marginTop: '8px' }}>Términos Privacidad Política Configuración</small>
      </div>
    </aside>
  );
}

export default Sidebar;
