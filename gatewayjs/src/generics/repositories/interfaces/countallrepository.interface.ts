export interface ICountAllRepository {
	countAll(): Promise<number>;
}