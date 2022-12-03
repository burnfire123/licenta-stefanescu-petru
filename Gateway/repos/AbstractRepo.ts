import { EntityId } from "../models/Entity.ts";

export default interface Repo<E> {
    create(entity: E): Promise<E>;
    find(id: EntityId): Promise<E | undefined>;
    findAll(): Promise<E[]>;
    update(entity: E): Promise<E>;
    delete(id: EntityId): Promise<void>;
}