using FluentValidation;

class ArticleValidator : AbstractValidator<Article>
{
    public ArticleValidator() {
        RuleFor(entity => entity.Name).NotEmpty();
        RuleFor(entity => entity.Url).NotEmpty();
    }
}