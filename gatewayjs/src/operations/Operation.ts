export interface IOperation<IInput, IOutput> {
  execute(data: IInput): Promise<IOutput>;
}

export abstract class Operation<IInput, IOutput>
  implements IOperation<IInput, IOutput>
{
  abstract execute(data: Partial<IInput>): Promise<IOutput>;
}
