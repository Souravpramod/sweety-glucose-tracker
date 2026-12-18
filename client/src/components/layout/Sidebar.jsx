
import { NavLink } from 'react-router-dom';

import '../../styles/Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      

      <nav className="sidebar__nav" aria-label="Dashboard navigation">
        <p className="sidebar__section-title">MENU</p>

        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
          }
        >
          <span className="sidebar__link-icon">⌂</span>
          <span>Getting Started</span>
        </NavLink>

        <NavLink
          to="/readings"
          className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
          }
         >
          <span className="sidebar__link-icon">▤</span>
          <span>Readings</span>
      </NavLink>

      <NavLink
        to="/reports"
        className={({ isActive }) =>
            `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
         }
       >
        <span className="sidebar__link-icon">▥</span>
        <span>Reports</span>
    </NavLink>

      <NavLink
      to="/statistics"
      className={({ isActive }) =>
          `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
      }
      >
      <span className="sidebar__link-icon">▥</span>
      <span>Statistics</span>
  </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
