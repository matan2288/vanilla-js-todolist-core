export const renderMain = () => {
	const main = document.querySelector('main');

	if (main) {
		return (main.innerHTML = `
        <section id="search-add-task">
            <div class="header">
                <div>
                    <h2>My Tasks</h2>
                    <p>Stay productive and keep learning JS</p>
                </div>

                <div id="search-container"></div>
            </div>

            <div id="add-task-container"></div>
        </section>

        <section id="tasks-container"></section>
        <section id="tasks-progress"></section>
        `);
	}
};
