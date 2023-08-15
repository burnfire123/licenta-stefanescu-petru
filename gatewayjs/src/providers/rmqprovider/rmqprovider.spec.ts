import { Test, TestingModule } from "@nestjs/testing";
import { RMQProvider } from "./rmqprovider";

describe("Rmqprovider", () => {
  let provider: RMQProvider;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RMQProvider],
    }).compile();

    provider = module.get<RMQProvider>(RMQProvider);
  });

  it("should be defined", () => {
    expect(provider).toBeDefined();
  });
});
