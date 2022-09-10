import Logger from "js-logger";
import initApp from "../../common.js";
import { URLValidator, URLValidatorError } from "../../URLValidator.js";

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

async function navigate(url) {
    const page = cy.visit(url);
    const {urls, paragraphs} = extractData(page);
    const visitedSet = new Set();
    const urlValidator = new URLValidator(visitedSet, url);
    await page.then(()=>{
        for(const urlToVisit of urls) {
            try {
                urlValidator.validate(urlToVisit);
                console.log(urlToVisit);
            }
            catch (err) {
                if (err instanceof URLValidatorError) {
                    Logger.info(`${urlToVisit} is not valid. Message: ${err.message}. Details: ${JSON.stringify({
                        initialURL: url
                    })}`);
                } else {
                    throw err;
                }
            }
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
            await navigate(publicationURL);
        } catch (ex) {
            cy.log(ex);
        }
    });
});