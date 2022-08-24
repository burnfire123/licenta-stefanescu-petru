import initApp from "../../common.js";

function navigate(url) {
    describe(`Navigate ${url}`, async ()=>{
        await cy.visit(url).get('a').then($elems=>{
            $elems.each(function(index) {
                console.log(this.href);
            })
        });
    });
}

describe('Visual Crawler', async () => {
    let crawlerObjects = {};
    before(async () => {
        crawlerObjects = await initApp({
            dataSource: "visual"
        });
    });
    it('Initial visited page', async () => {
        try {
            const {publicationURL, payloadQueue, articleSender} = crawlerObjects;
            navigate(publicationURL);
        } catch (ex) {
            cy.log(ex);
        }
    });
});