import React from 'react';
import './TopBar.css';

const StatCard = ({ label, value }) => (
  <div className="stat-card">
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const TopBar = ({ progressPercent = 0, stats = {} }) => {
  const { wins = 0, losses = 0, current = 0, allTime = 0 } = stats;
  return (
    <div className="topbar">
      <div className="progress">
        <div className="progress-header">
          <span>Daily Progress</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>
      <div className="stats">
        <StatCard label="Wins" value={wins} />
        <StatCard label="Losses" value={losses} />
        <StatCard label="Current" value={current} />
        <StatCard label="All Time" value={allTime} />
      </div>
    </div>
  );
};

export default TopBar;
