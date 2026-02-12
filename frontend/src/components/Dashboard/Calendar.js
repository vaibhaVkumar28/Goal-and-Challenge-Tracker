import React, { useState, useEffect, useMemo } from 'react';
import './Calendar.css';

const Calendar = ({ dailyGoals = [] }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month, year) => new Date(year, month, 1).getDay(); // 0 for Sunday, 1 for Monday

  const getDailyProgress = useMemo(() => {
    // Map goals to dates for easier lookup
    const dailyGoalMap = new Map(); // Map: 'YYYY-MM-DD' -> { totalGoals: N, completedGoals: M }

    dailyGoals.forEach(goal => {
      const date = new Date(goal.createdAt).toISOString().split('T')[0];
      if (!dailyGoalMap.has(date)) {
        dailyGoalMap.set(date, { total: 0, completed: 0 });
      }
      const dayStats = dailyGoalMap.get(date);
      dayStats.total += 1;
      if (goal.completed) {
        dayStats.completed += 1;
      }
    });

    return (year, month, day) => {
      const dateStr = new Date(year, month, day).toISOString().split('T')[0];
      const stats = dailyGoalMap.get(dateStr);
      if (!stats) return 0;
      return Math.round((stats.completed / stats.total) * 100);
    };
  }, [dailyGoals]);

  const renderCalendarDays = () => {
    const totalDays = daysInMonth(currentMonth, currentYear);
    const startDay = firstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Empty leading days
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty" />);
    }

    // Actual days
    for (let day = 1; day <= totalDays; day++) {
      const progress = getDailyProgress(currentYear, currentMonth, day);
      let progressClass = '';
      if (progress > 0 && progress < 100) progressClass = 'partial-progress';
      if (progress === 100) progressClass = 'full-progress';

      days.push(
        <div key={`day-${day}`} className={`calendar-day ${progressClass}`}>
          {day}
          {progress > 0 && <span className="progress-text">{progress}%</span>}
        </div>
      );
    }
    return days;
  };

  const monthNames = ["January", "February", "March", "April", "May", "June",
                      "July", "August", "September", "October", "November", "December"];

  const handlePrevMonth = () => {
    setCurrentMonth(prev => (prev === 0 ? 11 : prev - 1));
    if (currentMonth === 0) setCurrentYear(prev => prev - 1);
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => (prev === 11 ? 0 : prev + 1));
    if (currentMonth === 11) setCurrentYear(prev => prev + 1);
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={handlePrevMonth}>&lt;</button>
        <h2>{monthNames[currentMonth]} {currentYear}</h2>
        <button onClick={handleNextMonth}>&gt;</button>
      </div>
      <div className="calendar-weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="calendar-days">
        {renderCalendarDays()}
      </div>
    </div>
  );
};

export default Calendar;
