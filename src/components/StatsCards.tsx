function StatsCards() {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <p>Total Links</p>
        <h2>24</h2>
        <span>🔗 Links created</span>
      </div>

      <div className="stat-card">
        <p>Total Clicks</p>
        <h2>1,248</h2>
        <span>📈 Link visits</span>
      </div>

      <div className="stat-card">
        <p>Active Links</p>
        <h2>20</h2>
        <span>🟢 Currently active</span>
      </div>
    </div>
  );
}

export default StatsCards;