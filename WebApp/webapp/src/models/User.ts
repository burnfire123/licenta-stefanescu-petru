export interface User {
	firstName: string;
	lastName: string;
	username: string;
}

export function getUserFullname(user: User) {
	return `${user.firstName} ${user.lastName} (${user.username})`;
}
