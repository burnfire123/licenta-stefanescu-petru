export class GatewayService {
	constructor(private endpointName: string) { }
	protected get baseUrl(): string {
		return `${import.meta.env.VITE_GATEWAY_URL}/${this.endpointName}`;
	}
	protected getEndpointUrl(path?: string) {
		return `${this.baseUrl}/${path ?? ""}`;
	}
}