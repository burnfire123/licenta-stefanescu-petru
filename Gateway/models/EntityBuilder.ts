import Entity from "./Entity";

export default interface EntityBuilder<T extends Entity> {
    build(): T;
}