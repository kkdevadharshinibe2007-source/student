
function Navbar({ activePage }) {
  return (
    <header className="topbar">
      <div>
        <span className="topbar-label">
          WORKSPACE / {activePage.toUpperCase()}
        </span>

        <h1>{activePage}</h1>
      </div>

      <div className="topbar-user">
        <div className="online-indicator"></div>
        <span>Administrator</span>
        <div className="profile-avatar">A</div>
      </div>
    </header>
  );
}

export default Navbar;
