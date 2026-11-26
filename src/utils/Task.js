export class Task {
	constructor(title, completed) {
		this.id = 'TID-' + (Math.floor(Math.random() * 5000) + 1000);
		this.title = title;
		this.completed = completed;
	}
}

export const generateMockTasks = (num) => {
	let generatedTasks = [];
	for (let i = 0; i < num; i++) {
		generatedTasks.push(new Task('something', false));
	}

	return generatedTasks;
};
