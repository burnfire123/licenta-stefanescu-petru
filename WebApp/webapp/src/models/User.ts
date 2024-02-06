export interface User {
	_id: string;
	id?: string;
	firstName: string;
	lastName: string;
	username: string;
}

export function getUserFullname(user: User) {
	return `${user.firstName} ${user.lastName} (${user.username})`;
}
