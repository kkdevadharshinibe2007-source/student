
function StatCard({ icon, title, value, description, iconColor }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${iconColor}`}>
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
        <small>{description}</small>
      </div>
    </div>
  );
}

export default StatCard;
