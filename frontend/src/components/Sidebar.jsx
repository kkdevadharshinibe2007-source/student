
function Sidebar({ activePage, setActivePage, onLogout }) {
  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Students", icon: "♙" },
    { name: "Courses", icon: "▤" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-symbol">S</div>

        <div>
          <h2>
            STUDENT<span>HUB</span>
          </h2>
          <small>MANAGEMENT PORTAL</small>
        </div>
      </div>

      <div className="sidebar-section">WORKSPACE</div>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`sidebar-link ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => setActivePage(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile-mini">
          <div className="profile-avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <small>Management account</small>
          </div>
        </div>

        <button className="logout-button" onClick={onLogout}>
          ↪ Sign Out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
