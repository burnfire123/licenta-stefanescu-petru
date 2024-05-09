export class CreateTrainDataDto {
	articleId: string;
	paragraph: string;
	labels: { [key: string]: number };
}
