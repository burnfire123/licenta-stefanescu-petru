import { IOperation } from "./interfaces/operation.interface";

export abstract class Operation<IInput, IOutput>
	implements IOperation<IInput, IOutput>
{
	abstract execute(data: IInput): Promise<IOutput>;
}
