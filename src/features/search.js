import { renderTasks } from '../utils/render-tasks.js';
import { state, updateState } from '../utils/session-state.js';

const tasksContainer = document.getElementById('tasks-container');
const searchContainer = document.getElementById('search-container');

if (searchContainer) {
	searchContainer.innerHTML = `<div class="search"><input id="search-input" type="search" placeholder="Search Tasks..." /></div>`;
}

function debounce(cb, delay = 1000) {
	let timeout;
	return function (...args) {
		if (tasksContainer) {
			tasksContainer.innerHTML = `<div class="tasks"><div class="tasks-loading"><svg width="20" height="20" fill="#222" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/><path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" type="rotate" dur="0.75s" values="0 12 12;360 12 12" repeatCount="indefinite"/></path></svg><span>Loading...</span></div></div>`;
		}
		clearTimeout(timeout);
		timeout = setTimeout(() => cb.apply(this, args), delay);
	};
}

function handleSearch(e) {
	const query = e.target.value.trim().toLowerCase();
	updateState('searchQuery', query);
	const filtered = state.tasks.filter((task) => task.title && task.title.toLowerCase().includes(query));

	if (tasksContainer) {
		tasksContainer.innerHTML = `<div class="tasks">${filtered.length ? renderTasks(filtered) : 'No results found'}</div>`;
	}
}

const searchInputEl = document.getElementById('search-input');
if (searchInputEl) {
	searchInputEl.addEventListener('input', debounce(handleSearch));
}
