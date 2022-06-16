import Article from "../../../../models/Article/Article";
import Publication from "../../../../models/Publication/Publication";

describe('Article', () => {
    it('should create an instance', () => {
        expect(new Article(1, new Publication(1, 'name', 'url', []), 'title', ['content'])).toBeTruthy();
    });
});