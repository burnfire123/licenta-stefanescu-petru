import Article from "../../../../models/Article/Article";
import Publication from "../../../../models/Publication/Publication";

export default function runArticleEntityTest() {
    describe('Article entity', () => {
        it('should create an instance', () => {
            expect(new Article(1, new Publication(1, 'name', 'url', [], 'source'), 'url', 'title', ['content'])).toBeTruthy();
        });
    });
}