import fetch from "node-fetch";
import { parse } from "node-html-parser";
import { setTimeout } from "timers/promises";

function checkArgs(args) {
    if (args.length < 1) {
        console.log("Usage: node index.js <url>");
        process.exit(1);
    }
}

class Crawler {
    static _RECURSION_DEPTH_LIMIT = 100;
    static _DELAY_TIME_MS = 250;
    constructor(url) {
        this._url = url;
        try {
            this._domain = url.split("/")[2];
            console.log(this._domain);
        } catch {
            throw new Error("Invalid URL");
        }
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
            const html = await this._fetchURL(url);
            const doc = parse(html);
            return doc;
        } catch {
            throw new Error(`Could not fetch document at ${url}`);
        }
    }

    async _processDocument(document) {
        const title = document.querySelector("title").textContent;
        const links = document
            .querySelectorAll("a")
            .map((link) => link.getAttribute("href"));
        const result = {
            title,
            links,
        };
        return result;
    }

    _isURLOnSameDomain(url) {
        return url.split("/")[2] === this._domain;
    }

    _isLinkValid(link) {
        return this._isURLOnSameDomain(link) && !this._isLinkVisited(link);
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
                const document = await this._getDocument(url);
                const result = await this._processDocument(document);
                this._addVisited(url);
                // console.log(result);
                console.log(url, recursionDepth);
                for (const link of result.links) {
                    if (this._isLinkValid(link))
                        await this._navigate(link, recursionDepth + 1);
                }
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
