export default interface Validator<E>{
    validate(entity: E): void;
}