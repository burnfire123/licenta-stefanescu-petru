import { Test, TestingModule } from "@nestjs/testing";
import { RejectedContentsService } from "./rejected-contents.service";

describe("RejectedContentsService", () => {
  let service: RejectedContentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RejectedContentsService],
    }).compile();

    service = module.get<RejectedContentsService>(RejectedContentsService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
