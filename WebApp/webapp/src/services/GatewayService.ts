export class GatewayService {
	constructor(private endpointName: string) { }
	protected get baseUrl(): string {
		return `${import.meta.env.VITE_GATEWAY_URL}/${this.endpointName}`;
	}
	protected getEndpointUrl(path?: string) {
		return `${this.baseUrl}/${path ?? ""}`;
	}
	protected getDefaultRequestOptions(token: string) {
		return {
			headers: {
				Authorization: `Bearer ${token}`
			}
		};
	}
}