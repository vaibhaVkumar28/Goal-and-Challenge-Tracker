import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ user, dailyGoals, onToggleGoal, onCreateGoal, onNavigate, onDeleteGoal }) => {
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const navigate = useNavigate(); // Re-add useNavigate to Sidebar

  const handleAddGoal = () => {
    if (newGoalTitle.trim()) {
      onCreateGoal(newGoalTitle);
      setNewGoalTitle('');
    }
  };

  return (
    <aside className="sidebar">
      <div className="profile-section">
        <div className="avatar-circle">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
        <div className="profile-info">
          <div className="profile-name">{user?.name || 'User'}</div>
          <div className="profile-level">Level: {user?.level || 1}</div>
          <div className="profile-xp">{user?.points || 0} pts</div>
          <div className="profile-streak">Streak: {user?.streak || 0} days</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        <button onClick={() => onNavigate('/dashboard')}>Home</button>
        <button onClick={() => onNavigate('/calendar')}>Calendar</button> {/* Use onNavigate for Calendar */}
        <button onClick={() => alert('Journal Page - To be implemented')}>Journal</button>
        <button onClick={() => alert('Friends Page - To be implemented')}>Friends</button>
      </nav>
      <div className="daily-goals-section">
        <div className="header">
          <h3>Daily Goals</h3>
        </div>
        <div className="add-goal-input-group">
          <input
            style={{ padding: '0.5rem', borderRadius: 8, border: 'none', background: '#181829', color: '#fff', flexGrow: 1 }}
            placeholder="Add new goal" value={newGoalTitle} onChange={(e) => setNewGoalTitle(e.target.value)} />
          <button className="new-challenge-btn" onClick={handleAddGoal}>Add Goal</button>
        </div>
        <ul>
          {dailyGoals?.map((goal) => (
            <li key={goal._id} className={goal.completed ? 'completed' : ''}> {/* Use _id from MongoDB */}
              <input type="checkbox" checked={goal.completed} onChange={() => onToggleGoal(goal._id)} />
              <span>{goal.title}</span> {/* Wrap title in span for better styling control */}
              <button className="delete-goal-btn" onClick={() => onDeleteGoal(goal._id)}>X</button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
