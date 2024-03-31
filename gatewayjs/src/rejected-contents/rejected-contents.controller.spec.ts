import { Test, TestingModule } from "@nestjs/testing";
import { RejectedContentsController } from "./rejected-contents.controller";
import { RejectedContentsService } from "./rejected-contents.service";

describe("RejectedContentsController", () => {
  let controller: RejectedContentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RejectedContentsController],
      providers: [RejectedContentsService],
    }).compile();

    controller = module.get<RejectedContentsController>(
      RejectedContentsController,
    );
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
