import { generateMockTasks } from '../utils/Task.js';

export const STORAGE_KEY = 'key';

const initialState = {
	tasks: generateMockTasks(3) || [],
	searchQuery: '',
	activeFilter: 'all',
	filters: ['all', 'completed', 'pending'],

	get total() {
		return this.tasks;
	},
	get completed() {
		return this.tasks.filter((task) => task.completed === true);
	},
	get pending() {
		return this.tasks.filter((task) => task.completed === false);
	},
	get progress_pcnt() {
		return this.total.length === 0 ? 0 : Math.floor((this.completed.length / this.total.length) * 100);
	},
};

const storedState = localStorage.getItem(STORAGE_KEY);

export let state;

if (storedState) {
	state = JSON.parse(storedState);
} else {
	state = initialState;
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function updateState(key, value) {
	state[key] = value;

	// Persist updated state
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
