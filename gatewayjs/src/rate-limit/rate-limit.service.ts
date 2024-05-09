import { Inject, Injectable, OnModuleDestroy } from "@nestjs/common";
import { createClient } from "@redis/client";

@Injectable()
export class RateLimitService implements OnModuleDestroy {
	constructor(@Inject("redisConnection") private redisConnection: ReturnType<typeof createClient>) { }
	async onModuleDestroy() {
		await this.redisConnection.disconnect();
	}
	private async saveRequestAttempt(
		ip: string,
		data: { requestsMade: number },
		cooldownMinutes: number,
	) {
		return this.redisConnection.set(ip, JSON.stringify(data), {
			EX: cooldownMinutes * 60,
		});
	}

	private async getIpData(ip: string): Promise<{ requestsMade: number }> {
		return JSON.parse(await this.redisConnection.get(ip));
	}

	async rateLimit(
		ip: string,
		cooldownMinutes: number,
		maxNumberOfRequestsPerMinute: number,
	) {
		const ipData = await this.getIpData(ip);
		if (!ipData) {
			await this.saveRequestAttempt(ip, { requestsMade: 1 }, cooldownMinutes);
			return 1;
		}
		const { requestsMade } = ipData;
		const newData = {
			...ipData,
			requestsMade: requestsMade + 1,
		};
		await this.saveRequestAttempt(ip, newData, cooldownMinutes);
		if (requestsMade >= maxNumberOfRequestsPerMinute) {
			return -1;
		}
		return requestsMade;
	}
}
