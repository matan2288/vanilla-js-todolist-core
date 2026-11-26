import { renderTasks } from '../utils/render-tasks.js';
import { state, updateState } from '../utils/session-state.js';

const tasksContainer = document.getElementById('tasks-container');

if (tasksContainer) {
	tasksContainer.innerHTML = `
	  <div class="tasks">
	    ${renderTasks()}
	  </div>
	`;

	tasksContainer.addEventListener('click', (e) => {
		const button = e.target.closest('.delete-task');
		if (!button) return;

		const taskEl = button.closest('.task');
		const updatedTasks = state.tasks.filter((task) => task.id !== taskEl.id);
		updateState('tasks', updatedTasks);
		taskEl.remove();

		if (updatedTasks.length === 0) {
			tasksContainer.innerHTML = `
			  <div class="tasks">
			    ${renderTasks()}
			  </div>
			`;
		}
	});

	tasksContainer.addEventListener('change', (e) => {
		const checkbox = e.target.closest('.task-checkbox');
		if (!checkbox) return;

		const taskEl = checkbox.closest('.task');
		const updatedTasks = state.tasks.map((task) =>
			task.id === taskEl.id ? { ...task, completed: checkbox.checked } : task
		);
		updateState('tasks', updatedTasks);
		taskEl.classList.toggle('completed', checkbox.checked);
	});
}
