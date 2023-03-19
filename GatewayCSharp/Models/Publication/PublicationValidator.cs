using FluentValidation;

public class PublicationValidator : AbstractValidator<Publication>
{
    public PublicationValidator()
    {
        RuleFor(publication => publication.Name).NotEmpty();
        RuleFor(publication => publication.Url).NotEmpty();
    }
}