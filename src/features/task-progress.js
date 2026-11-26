import { state } from '../utils/session-state';

export const renderTasksProgress = () => {
  const tasksProgress = document.querySelector('#stats-container');
  console.log(state.total.length);

  if (tasksProgress && state) {
    return (tasksProgress.innerHTML = `
      <div class="stats-wrapper">
        <div class="stats-header">
          <h2>Overview & Progress</h2>
          <p>Track your task completion status</p>
        </div>
  
        <div class="stats-progress-card">
          <div class="progress-info">
            <span>Overall Completion</span>
            <span class="progress-percent">${state.progress_pcnt}%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${state.progress_pcnt}%;"></div>
          </div>
        </div>
  
        <div class="stats-cards-grid">
          <div class="stat-card">
            <span class="stat-num">${state.total.length}</span>
            <span class="stat-label">Total Tasks</span>
          </div>
          <div class="stat-card">
            <span class="stat-num completed">${state.completed.length}</span>
            <span class="stat-label">Completed</span>
          </div>
          <div class="stat-card">
            <span class="stat-num pending">${state.pending.length}</span>
            <span class="stat-label">Pending</span>
          </div>
        </div>
      </div>
    `);
  }
};
