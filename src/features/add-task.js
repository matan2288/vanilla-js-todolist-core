import { renderTasks } from '../utils/render-tasks';
import { STORAGE_KEY, updateState, state } from '../utils/session-state';
import { Task } from '../utils/Task';

const addTaskContainer = document.getElementById('add-task-container');
let inputValue = '';

if (addTaskContainer) {
	addTaskContainer.innerHTML = `
    <div class="add-task">
      <input type="text" placeholder="What needs to be done?" />
      <button type="button">Add</button>
      <span id="select-container"></span>
    </div>
  `;
}

let add_task_btn = document.querySelector('.add-task button');
let add_task_input = document.querySelector('.add-task input');

add_task_input.addEventListener('input', (e) => {
	inputValue = e.currentTarget.value;
});

add_task_btn.addEventListener('click', (e) => {
	if (inputValue.trim() !== '') {
		const newTask = new Task(inputValue, false);
		const updatedTasks = [...state.tasks, newTask];
		updateState('tasks', updatedTasks);
		const tasksContainer = document.getElementById('tasks-container');
		if (tasksContainer) {
			tasksContainer.innerHTML = `<div class="tasks">${renderTasks()}</div>`;
		}
		add_task_input.value = '';
		inputValue = '';
	}
});
