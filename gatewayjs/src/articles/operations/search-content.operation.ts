import { Operation } from "src/src/generics/operations/operation";
import { SearchContentDto } from "../dto/search-content.dto";
import { Article } from "../entities/article.entity";
import { Injectable } from "@nestjs/common";

type TInput = SearchContentDto;
type TOutput = Article[];

@Injectable()
export class SearchContentOperation extends Operation<TInput, TOutput> {
	execute(data: SearchContentDto): Promise<TOutput> {
		throw new Error("Method not implemented.");
	}
}