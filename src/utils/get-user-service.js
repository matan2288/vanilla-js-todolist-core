export const getUserDetails = async () => {
	const res = await fetch('https://dummyjson.com/users/1');
	const data = await res.json();

	return {
		fullName: data.firstName + '' + data.lastName,
		email: data.email,
		img: data.image,
	};
};

// export const getUser = new Promise((res, rej) => {
//     const response = fetch("https://dummyjson.com/users/1");
//     if (response) {
//         return res(response);
//     } else {
//         return rej("faliure");
//     }
// })
