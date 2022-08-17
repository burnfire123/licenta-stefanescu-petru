import Article from "../../../../models/Article/Article";
import ArticleValidator from "../../../../models/Article/ArticleValidator";
import Publication from "../../../../models/Publication/Publication";

export default function runArticleValidatorTest() {
    describe('ArticleValidator', () => {
        it('should create an instance', () => {
            //create an instance of the class
            const articleValidator = new ArticleValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], 'source');
            //create an article
            const article = new Article(1, publication, 'url', 'title', ['content']);
            //validate the publication
            articleValidator.validate(article);
        });
        it('should throw an error if the article title is not provided', () => {
            //create an instance of the class
            const articleValidator = new ArticleValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], 'source');
            //create an article
            const article = new Article(1, publication , '', '', ['content']);
            //validate the publication
            expect(() => articleValidator.validate(article)).toThrow();
        });
        it('should throw an error if the article url is not provided', () => {
            //create an instance of the class
            const articleValidator = new ArticleValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], 'source');
            //create an article
            const article = new Article(1, publication , '', 'title', ['content']);
            //validate the publication
            expect(() => articleValidator.validate(article)).toThrow();
        });
        it('should have empty array as content if the article content is not provided', () => {
            //create an instance of the class
            const articleValidator = new ArticleValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], 'source');
            //create an article
            const article = new Article(1, publication , 'url', 'title');
            //validate the publication
            articleValidator.validate(article);
            //check if the content is empty
            expect(article.content).toEqual([]);
        });
        it('should have the found date set to the current date if the article found date is not provided', () => {
            //create an instance of the class
            const articleValidator = new ArticleValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], 'source');
            //create an article
            const article = new Article(1, publication , 'url', 'title', ['content']);
            //validate the publication
            articleValidator.validate(article);
            //check if the found date is set to the current date
            expect(article.foundDate.getDate()).toEqual(new Date().getDate());
        });
    });
}