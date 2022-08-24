import initApp from "../../common.js";

function extractData(page) {
    const urls = [];
    const paragraphs = [];

    page.get('a').then($elems=>{
        $elems.each(function(index) {
            urls.push(this.href);
        });
    });

    page.get('p').then($elems=>{
        $elems.each(function(index) {
            paragraphs.push(this.innerText);
        });
    });
    return {urls, paragraphs};
}

function navigate(url) {
    describe(`Navigate ${url}`, async ()=>{
        const page = cy.visit(url);
        const {urls, paragraphs} = extractData(page);
        console.log(urls, paragraphs);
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