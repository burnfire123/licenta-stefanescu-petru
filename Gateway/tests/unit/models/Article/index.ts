import runArticleEntityTest from "./Article"
import runArticleValidatorTest from "./ArticleValidator";

export default function runArticleTest() {
    describe('Article', () => {
        runArticleEntityTest();
        runArticleValidatorTest();
    });
}