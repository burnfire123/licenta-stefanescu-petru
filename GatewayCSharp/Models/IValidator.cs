public interface IValidator<E> where E: Entity {
    /// <summary>
    /// Throws an error if the entity provided isn't valid
    /// </summary>
    /// <param name="entity">Entity to validate</param>
    public void Validate(E entity);
}