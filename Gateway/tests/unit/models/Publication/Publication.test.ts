import Publication from "../../../../models/Publication/Publication";

describe('Publication', () => {
    it('should create an instance', () => {
        expect(new Publication(1, 'name', 'url', [])).toBeTruthy();
    });
});