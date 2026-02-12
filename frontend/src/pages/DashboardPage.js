import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from '../components/Dashboard/Sidebar';
import '../components/Dashboard/Sidebar.css';
import TopBar from '../components/Dashboard/TopBar';
import '../components/Dashboard/TopBar.css';
import ChallengeList from '../components/Dashboard/ChallengeList';
import '../components/Dashboard/ChallengeList.css';
import Calendar from '../components/Dashboard/Calendar'; // Import Calendar component
import '../components/Dashboard/Calendar.css'; // Import Calendar CSS
import api from '../api'; // Re-import api
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [goals, setGoals] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [newChallengeTitle, setNewChallengeTitle] = useState('');
  const [newChallengeDesc, setNewChallengeDesc] = useState('');
  const [newChallengePoints, setNewChallengePoints] = useState(0); // New state for challenge points
  const [currentView, setCurrentView] = useState('dashboard'); // State to manage current view
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userRes, goalsRes, challengesRes] = await Promise.all([
          api.get('/user/me'),
          api.get('/goals'),
          api.get('/challenges'),
        ]);
        setUser(userRes.data);
        setGoals(goalsRes.data);
        setChallenges(challengesRes.data);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        // Handle unauthorized or other errors, e.g., redirect to login
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/');
        }
      }
    };
    loadData();
  }, [navigate]);

  const progressPercent = useMemo(() => {
    if (!goals.length) return 0;
    const done = goals.filter(g => g.completed).length;
    return Math.round((done / goals.length) * 100);
  }, [goals]);

  const stats = useMemo(() => {
    const winsPoints = challenges.filter(c => c.status === 'completed').reduce((sum, c) => sum + (c.points || 0), 0);
    const lossesCount = challenges.filter(c => c.status === 'failed').length;
    const currentPointsOnStake = challenges.filter(c => c.status === 'active').reduce((sum, c) => sum + (c.points || 0), 0);
    const allTimePoints = user?.points || 0; // From user profile

    return { wins: winsPoints, losses: lossesCount, current: currentPointsOnStake, allTime: allTimePoints };
  }, [challenges, user]);

  const handleCreateChallenge = async () => {
    if (!newChallengeTitle.trim()) return;
    try {
      const res = await api.post('/challenges', { title: newChallengeTitle, description: newChallengeDesc, points: newChallengePoints });
      setChallenges(prev => [res.data, ...prev]);
      setNewChallengeTitle('');
      setNewChallengeDesc('');
      setNewChallengePoints(0);
    } catch (error) {
      console.error("Error creating challenge:", error);
    }
  };

  const handleUploadProof = async (updatedChallenge) => {
    // onUploaded now receives the whole updated challenge object from ChallengeList
    setChallenges(prev => prev.map(c => (c._id === updatedChallenge._id ? updatedChallenge : c)));
    // The actual upload call is in ChallengeList.js
  };

  const handleChallengeStatusChange = async (updatedChallenge) => {
    // onStatusChange now receives the whole updated challenge object from ChallengeList
    setChallenges(prev => prev.map(c => (c._id === updatedChallenge._id ? updatedChallenge : c)));
    // The actual status update call is in ChallengeList.js
  };

  const handleDeleteChallenge = async (challengeId) => {
    try {
      await api.delete(`/challenges/${challengeId}`);
      setChallenges(prev => prev.filter(c => c._id !== challengeId));
    } catch (error) {
      console.error("Error deleting challenge:", error);
    }
  };

  const handleToggleGoal = async (goalId) => {
    const goalToUpdate = goals.find(g => g._id === goalId);
    if (!goalToUpdate) return;

    try {
      const res = await api.put(`/goals/${goalId}`, { completed: !goalToUpdate.completed });
      setGoals(prev => prev.map(g => (g._id === res.data._id ? res.data : g)));

      // Update user points if goal is completed
      if (!goalToUpdate.completed) {
        const updatedUserRes = await api.put('/user/me', { points: (user?.points || 0) + 10 });
        setUser(updatedUserRes.data);
      }
    } catch (error) {
      console.error("Error toggling goal:", error);
    }
  };

  const handleCreateGoal = async (title) => {
    if (!title.trim()) return;
    try {
      const res = await api.post('/goals', { title });
      setGoals(prev => [res.data, ...prev]);
    } catch (error) {
      console.error("Error creating goal:", error);
    }
  };

  const handleDeleteGoal = async (goalId) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      try {
        await api.delete(`/goals/${goalId}`);
        setGoals(prev => prev.filter(g => g._id !== goalId));
      } catch (error) {
        console.error("Error deleting goal:", error);
      }
    }
  };

  const handleSidebarNav = (path) => {
    if (path === '/calendar') {
      setCurrentView('calendar');
    } else if (path === '/dashboard') {
      setCurrentView('dashboard');
    } else {
      navigate(path); // For other future paths like Journal, Friends
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#181829' }}>
      <Sidebar user={user} dailyGoals={goals} onToggleGoal={handleToggleGoal} onCreateGoal={handleCreateGoal} onNavigate={handleSidebarNav} onDeleteGoal={handleDeleteGoal} />
      <main style={{ flex: 1, padding: '2rem', color: '#fff', maxWidth: 1200, margin: '0 auto', overflowY: 'auto' }}> {/* Re-added overflowY: 'auto' */}
        {currentView === 'dashboard' && (
          <>
            <TopBar progressPercent={progressPercent} stats={stats} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              {/* New Challenge Creation Section */}
              <div className="new-challenge-section" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}> {/* Adjusted gap */}
                  <h3 style={{ margin: 0, color: '#fff', whiteSpace: 'nowrap' }}>Add Challenge</h3> {/* Aligned with inputs */}
                  <input
                    style={{ padding: '0.5rem', borderRadius: 8, border: 'none', background: '#22223a', color: '#fff', minWidth: 120, flexGrow: 1 }} /* Dark background, flexGrow */
                    placeholder="Title" value={newChallengeTitle} onChange={(e) => setNewChallengeTitle(e.target.value)} />
                  <input
                    style={{ padding: '0.5rem', borderRadius: 8, border: 'none', background: '#22223a', color: '#fff', minWidth: 150, flexGrow: 1 }} /* Dark background, flexGrow */
                    placeholder="Description (optional)" value={newChallengeDesc} onChange={(e) => setNewChallengeDesc(e.target.value)} />
                  <input
                    type="number"
                    style={{ padding: '0.5rem', borderRadius: 8, border: 'none', background: '#22223a', color: '#fff', width: 60 }} /* Dark background */
                    placeholder="Pts" value={newChallengePoints} onChange={(e) => setNewChallengePoints(e.target.value)} />
                  <button className="new-challenge-btn" onClick={handleCreateChallenge}>+ Add</button> {/* Changed button text */}
                </div>
              </div>

              <div className="challenge-list">
                <div className="header">
                  <h3>Active Challenges</h3> {/* Restored heading */}
                </div>
                <ChallengeList challenges={challenges} onUploaded={handleUploadProof} onStatusChange={handleChallengeStatusChange} onDeleteChallenge={handleDeleteChallenge} />
              </div>
            </div>
          </>
        )}

        {currentView === 'calendar' && (
          <Calendar dailyGoals={goals} />
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
