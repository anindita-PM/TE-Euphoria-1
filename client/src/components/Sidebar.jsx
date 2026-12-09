
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h3>My Account</h3>

      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "sidebar-link active" : "sidebar-link"
        }
      >
         Home
      </NavLink>

      <NavLink
        to="/orders"
        className={({ isActive }) =>
          isActive ? "sidebar-link active" : "sidebar-link"
        }
      >
        My Orders
      </NavLink>

    </aside>
  );
}

export default Sidebar;
