import { Injectable } from "@nestjs/common";
import { CreateRejectedContentDto } from "./dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "./dto/update-rejected-content.dto";

@Injectable()
export class RejectedContentsService {
  create(createRejectedContentDto: CreateRejectedContentDto) {
    return "This action adds a new rejectedContent";
  }

  findAll() {
    return `This action returns all rejectedContents`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rejectedContent`;
  }

  update(id: number, updateRejectedContentDto: UpdateRejectedContentDto) {
    return `This action updates a #${id} rejectedContent`;
  }

  remove(id: number) {
    return `This action removes a #${id} rejectedContent`;
  }
}
