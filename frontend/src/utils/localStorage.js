const storageKey = 'challengeAppData';

const getAppData = () => {
  const data = localStorage.getItem(storageKey);
  return data ? JSON.parse(data) : { users: [], challenges: [], goals: [] };
};

const setAppData = (data) => {
  localStorage.setItem(storageKey, JSON.stringify(data));
};

export const saveUser = (user) => {
  const data = getAppData();
  const existingIndex = data.users.findIndex(u => u.id === user.id);
  if (existingIndex > -1) {
    data.users[existingIndex] = user;
  } else {
    data.users.push(user);
  }
  setAppData(data);
};

export const getUser = (id) => {
  const data = getAppData();
  return data.users.find(u => u.id === id);
};

export const saveChallenge = (challenge) => {
  const data = getAppData();
  const existingIndex = data.challenges.findIndex(c => c.id === challenge.id);
  if (existingIndex > -1) {
    data.challenges[existingIndex] = challenge;
  } else {
    data.challenges.push(challenge);
  }
  setAppData(data);
};

export const getChallenges = () => {
  const data = getAppData();
  return data.challenges;
};

export const saveGoal = (goal) => {
  const data = getAppData();
  const existingIndex = data.goals.findIndex(g => g.id === goal.id);
  if (existingIndex > -1) {
    data.goals[existingIndex] = goal;
  } else {
    data.goals.push(goal);
  }
  setAppData(data);
};

export const getGoals = () => {
  const data = getAppData();
  return data.goals;
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('currentUser'));
};

export const setCurrentUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const clearCurrentUser = () => {
  localStorage.removeItem('currentUser');
};
