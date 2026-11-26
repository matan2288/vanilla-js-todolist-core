import { getUserDetails } from '../utils/get-user-service';

(async function renderTasksProgress() {
	const user_container = document.querySelector('#user-profile');

	const { fullName, email, img } = await getUserDetails();

	if (user_container) {
		return (user_container.innerHTML = `
        <div class="user-profile" id="user-profile">
            <img id="user-avatar" class="user-avatar" src=${img} alt="User Avatar" />
            <div class="user-info">
                <h3 id="user-name" class="user-name">${fullName}</h3>
                <p id="user-email" class="user-email">${email}</p>
            </div>
        </div>`);
	}
})();
