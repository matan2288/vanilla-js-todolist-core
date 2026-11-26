import { renderTasks } from '../utils/render-tasks.js';
import { state, updateState } from '../utils/session-state.js';

const selectContainer = document.getElementById('select-container');
const tasksContainer = document.getElementById('tasks-container');

if (selectContainer) {
	selectContainer.innerHTML = `
    <select id="filter-select" class="filter-select">
      <option value="all">All</option>
      <option value="pending">Pending</option>
      <option value="completed">Completed</option>
    </select>
  `;

	const filterSelect = document.getElementById('filter-select');

	if (filterSelect) {
		filterSelect.addEventListener('change', (e) => {
			const selectedFilter = e.target.value;
			updateState('activeFilter', selectedFilter);

			let filteredTasks = [];

			switch (selectedFilter) {
				case 'completed':
					filteredTasks = state.completed;
					break;
				case 'pending':
					filteredTasks = state.pending;
					break;
				case 'all':
				default:
					filteredTasks = state.tasks;
					break;
			}

			if (tasksContainer) {
				tasksContainer.innerHTML = `<div class="tasks">${renderTasks(filteredTasks)}</div>`;
			}
		});
	}
}
