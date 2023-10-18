// import { ConfigModule } from "@nestjs/config";
// import { Test, TestingModule } from "@nestjs/testing";
// import { testEnvFilePath } from "../models/constants";
// import { redisConnection } from "../providers/redis-connection/redis-connection";
// import { RateLimitService } from "./rate-limit.service";

// describe("RateLimitService", () => {
//   let service: RateLimitService;
//   let redis: any;

//   beforeAll(async () => {
//     const module: TestingModule = await Test.createTestingModule({
//       providers: [RateLimitService, redisConnection],
//       imports: [
//         ConfigModule.forRoot({
//           envFilePath: testEnvFilePath,
//         }),
//       ],
//     }).compile();

//     service = module.get<RateLimitService>(RateLimitService);
//     redis = module.get("redisConnection");
//   });

//   afterAll(async () => {
//     await redis.quit();
//   });

//   it("should be defined", () => {
//     expect(service).toBeDefined();
//   });
// });
