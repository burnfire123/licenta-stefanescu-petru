import Entity from "./Entity.ts";

export default interface EntityBuilder<T extends Entity> {
    build(): T;
}