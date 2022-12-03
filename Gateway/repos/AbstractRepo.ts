export default interface Repo<E> {
    create(entity: E): Promise<E>;
    find(id: number): Promise<E | undefined>;
    findAll(): Promise<E[]>;
    update(entity: E): Promise<E>;
    delete(entity: E): Promise<any>;
}