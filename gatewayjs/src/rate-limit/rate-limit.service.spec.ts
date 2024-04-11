import { faker } from "@faker-js/faker";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { RedisClientType, RedisFlushModes } from "@redis/client";
import { Connection } from "amqplib";
import { RateLimitModule } from "./rate-limit.module";
import { RateLimitService } from "./rate-limit.service";

describe("RateLimitService", () => {
	let service: RateLimitService;
	let redis: RedisClientType;
	let connection: Connection;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RateLimitModule]
		}).compile();

		service = module.get<RateLimitService>(RateLimitService);
		redis = module.get("redisConnection");
		connection = module.get<Connection>(getConnectionToken());
	});

	afterAll(async () => {
		await redis.quit();
		await connection.close();
	});

	beforeEach(async () => {
		await redis.flushDb(RedisFlushModes.SYNC);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
	it("Should allow a single request", async () => {
		await expect(service.rateLimit("127.0.0.1", 1, 1)).resolves.toEqual(1);
	});
	it("Should allow a request from another client even if one client is blocked", async () => {
		await service.rateLimit("127.0.0.1", 1, 1);
		await expect(service.rateLimit("127.0.0.1", 1, 1)).resolves.toEqual(-1);
		await expect(service.rateLimit(faker.internet.ip(), 1, 1)).resolves.toEqual(
			1,
		);
	});
});
