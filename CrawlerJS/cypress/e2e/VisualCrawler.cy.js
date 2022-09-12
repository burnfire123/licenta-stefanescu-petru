import Logger from "js-logger";
import initApp from "../../common.js";
import { URLValidator, URLValidatorError } from "../../URLValidator.js";

class VisualCrawler {
    constructor(publicationURL, payloadQueue, articleSender) {
        this.publicationURL = publicationURL;
        this.payloadQueue = payloadQueue;
        this.articleSender = articleSender;
        this.visitedSet = new Set();
        console.log(this.publicationURL);
        this.urlValidator = new URLValidator(this.visitedSet, this.publicationURL.replace(/^http(s)?/, "http"));
    }

    extractData(page) {
        const urls = [];
        const paragraphs = [];
    
        page.get('a').then($elems=>{
            $elems.each(function() {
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

    visitPage(url) {
        this.visitedSet.add(url);
        return cy.visit(url);
    }

    async navigate(url) {
        const page = this.visitPage(url);
        const {urls, paragraphs} = this.extractData(page);
        await page.then(()=>{
            for(const urlToVisit of urls) {
                try {
                    this.urlValidator.validate(urlToVisit);
                    this.visitPage(urlToVisit);
                }
                catch (err) {
                    if (err instanceof URLValidatorError) {
                        Logger.debug(`${urlToVisit} is not valid. Message: ${err.message}.`);
                    } else {
                        throw err;
                    }
                }
            }
        });
    }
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
            const { publicationURL, articleSender, payloadQueue } = crawlerObjects;
            const crawler = new VisualCrawler(publicationURL, payloadQueue, articleSender);
            await crawler.navigate(publicationURL);
        } catch (ex) {
            Logger.error(ex);
        }
    });
});