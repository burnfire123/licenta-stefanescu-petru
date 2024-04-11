export interface IOperation<IInput, IOutput> {
	execute(data: IInput): Promise<IOutput>;
}
