using FluentValidation;

public abstract class AbstractService<E> where E : Entity
{
    protected readonly ILogger<AbstractService<E>> _logger;
    public AbstractService() {
        this._logger = new LoggerFactory().CreateLogger<AbstractService<E>>();
    }
    public AbstractValidator<E>? Validator{ get; set; }
    protected void Validate(E entity) {
        try {
            Validator!.ValidateAndThrow(entity);
        } catch (Exception ex) {
            _logger.LogError($"Validation error occurred: {ex}");
            throw;
        }
    }
}