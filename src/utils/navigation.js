import { renderMain } from '../features/render-main';
import { renderTasksProgress } from '../features/task-progress';

renderMain();

const tasks = document.querySelector('#tasks');
const stats = document.querySelector('#stats');

const main = document.querySelector('main');
const stats_container = document.querySelector('#stats-container');

if (stats_container) stats_container.style.display = 'none';

if (tasks) {
	tasks.addEventListener('click', () => {
		if (!tasks.classList.contains('active')) {
			stats.classList.remove('active');
			tasks.classList.add('active');

			if (stats_container) stats_container.style.display = 'none';

			if (main) main.style.display = '';
		}
	});
}

if (stats) {
	stats.addEventListener('click', () => {
		if (!stats.classList.contains('active')) {
			tasks.classList.remove('active');
			stats.classList.add('active');
			if (main) main.style.display = 'none';
			if (stats_container) stats_container.style.display = '';
			renderTasksProgress();
		}
	});
}
