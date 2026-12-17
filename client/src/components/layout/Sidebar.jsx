
import { NavLink } from 'react-router-dom';
import SweetyLogo from '../SweetyLogo';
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
          <span>Dashboard</span>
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

      <span
        className="sidebar__link sidebar__link--disabled"
        aria-disabled="true"
      >
        <span className="sidebar__link-icon">▥</span>
        <span>Reports</span>
    </span>
      </nav>
    </aside>
  );
}

export default Sidebar;
