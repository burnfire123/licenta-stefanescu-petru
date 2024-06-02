class Gateway {
	constructor(private readonly apiUrl: string = process.env.NEXT_PUBLIC_API_URL!) {
	}
	private getAuthorization(token: string) {
		return `Bearer ${token}`;
	}
	private getUrl(path: string) {
		return `${this.apiUrl}${path}`;
	}
	private async handleResponse(response: Response) {
		const responseAsJson = await response.json();
		if (response.ok) {
			return responseAsJson;
		}
		throw new Error(`Error: ${responseAsJson.error}`);
	}
	private getHeaders(payload: Partial<{
		token: string;
	}>): Record<string, string> {
		const result: Record<string, string> = {
			'Content-Type': 'application/json',
		};
		if (payload.token) {
			result.Authorization = this.getAuthorization(payload.token);
		}
		return result;
	}
	async post<TBody, TReturn>(path: string, data: TBody, token?: string): Promise<TReturn> {
		const body = JSON.stringify(data);
		const response = await fetch(this.getUrl(path), {
			method: "POST",
			headers: this.getHeaders({ token }),
			body,
		});
		return this.handleResponse(response);
	}

	async put<TBody, TReturn>(path: string, data: TBody, token?: string): Promise<TReturn> {
		const body = JSON.stringify(data);
		const response = await fetch(this.getUrl(path), {
			method: "PUT",
			headers: this.getHeaders({ token }),
			body,
		});
		return this.handleResponse(response);
	}

	async get<TReturn, TBody = void>(path: string, data: TBody, token?: string): Promise<TReturn> {
		const body = JSON.stringify(data);
		const response = await fetch(this.getUrl(path), {
			method: "GET",
			headers: this.getHeaders({ token }),
			body,
		});
		return this.handleResponse(response);
	}

	async delete<TReturn, TBody = void>(path: string, data: TBody, token?: string): Promise<TReturn> {
		const body = JSON.stringify(data);
		const response = await fetch(this.getUrl(path), {
			method: "DELETE",
			headers: this.getHeaders({ token }),
			body,
		});
		return this.handleResponse(response);
	}
}

export const gateway = new Gateway();