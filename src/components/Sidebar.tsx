import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <h2 className="logo">🔗 ShortLink</h2>

      <p className="menu-title">WORKSPACE</p>

      <nav className="sidebar-menu">
        <button
          className="menu-item active"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

        <button className="menu-item">
          My Links
        </button>

        <button className="menu-item">
          Analytics
        </button>

        <button className="menu-item">
          Settings
        </button>
      </nav>

      <button
        className="logout-btn"
        onClick={() => navigate("/login")}
      >
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;