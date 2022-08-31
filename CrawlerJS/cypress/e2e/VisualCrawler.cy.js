import initApp from "../../common.js";
import { URLValidator } from "../../URLValidator.js";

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
    const page = cy.visit(url);
    const {urls, paragraphs} = extractData(page);
    const visitedSet = new Set();
    const urlValidator = new URLValidator(visitedSet, url);
    page.then(()=>{
        for(const urlToVisit of urls) {
            console.log(urlToVisit, urlValidator.validate(urlToVisit));
            // page.visit(urlToVisit);
        }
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