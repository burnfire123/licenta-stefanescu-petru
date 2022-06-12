import fetch from "node-fetch";
import { parse } from "node-html-parser";
import { setTimeout } from "timers/promises";
import blacklisted_links from "./links_blacklist.json";

function checkArgs(args) {
    if (args.length < 1) {
        console.log("Usage: node index.js <url>");
        process.exit(1);
    }
}

class Crawler {
    static _RECURSION_DEPTH_LIMIT = 100;
    static _DELAY_TIME_MS = 250;
    static _MIN_PARAGRAPH_LENGTH = 10;
    constructor(url) {
        this._url = url.replace(/^http(s)?/, "http");
        this._visited = new Set();
    }

    async _fetchURL(url) {
        console.log(`Fetching ${url}`);
        return fetch(url)
            .then((res) => res.text())
            .catch((err) => {
                throw err;
            });
    }

    async _getDocument(url) {
        try {
            if(url.startsWith("/"))
                url = this._url + url;
            const html = await this._fetchURL(url);
            return parse(html);
        } catch {
            throw new Error(`Could not fetch document at ${url}`);
        }
    }

    async _processDocument(document) {
        const title = document.querySelector("title").textContent;
        const links = document
            .querySelectorAll("a")
            .map((link) => link.getAttribute("href"));
        const content = document.querySelectorAll("p").map((p) => p.textContent);
        return {
            title,
            links,
            content
        };
    }

    _isURLOnSameDomain(url) {
        url = url.replace(/^http(s)?/, "http");
        return !!url && url.startsWith(this._url);
    }

    _isBlacklisted(link) {
        return !!blacklisted_links.find((l)=>link.includes(l));
    }

    _isLinkValid(link) {
        return !!link && 
        (this._isURLOnSameDomain(link) || (link.startsWith("/"))) && 
        !this._isBlacklisted(link) &&
        !this._isLinkVisited(link);
    }

    _isLinkVisited(link) {
        return this._visited.has(link);
    }

    _addVisited(url) {
        this._visited.add(url);
    }

    async _navigate(url, recursionDepth = 1) {
        if (recursionDepth < Crawler._RECURSION_DEPTH_LIMIT) {
            try {
                await setTimeout(Crawler._DELAY_TIME_MS);
                await this._getDocument(url).then(async (document) => {
                    const { title, links, content } = await this._processDocument(document);
                    this._addVisited(url);
                    console.log(this._visited);
                    for(const link of links) {
                        if (this._isLinkValid(link)) {
                            await this._navigate(link, recursionDepth + 1);
                        }
                    }
                });
            } catch (ex) {
                console.error(ex);
                return;
            }
        }
    }

    async navigate() {
        await this._navigate(this._url);
    }
}

async function main() {
    const args = process.argv.slice(2);
    checkArgs(args);
    const url = args[0];
    const crawler = new Crawler(url);
    crawler.navigate();
}

main();
