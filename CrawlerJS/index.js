import fetch from "node-fetch";
import { parse } from "node-html-parser";
import { setTimeout } from "timers/promises";
import blacklisted_links from "./links_blacklist.json" assert {type: 'json'};
import Logger from "js-logger";

function checkArgs(args) {
  Logger.info(`Received following arguments: ${args}`);
  if (args.length < 1) {
    Logger.error("Usage: node --experimental-json-modules index.js <url>");
    process.exit(1);
  }
}

class URLValidator {
  constructor(visitedSet) {
    this._visitedSet = visitedSet;
  }

  _isURLOnSameDomain(url) {
    url = url.replace(/^http(s)?/, "http");
    return url.startsWith(this._url);
  }

  _isBlacklisted(link) {
    return !!blacklisted_links.find((l) => link.includes(l));
  }

  validate(link) {
    if (!link) return false;
    Logger.debug(`${link} validation: is truthy `);

    if (!(this._isURLOnSameDomain(link) || link.startsWith("/"))) return false;
    Logger.debug(`${link} validation: is on same domain`);

    if (this._isBlacklisted(link)) return false;
    Logger.debug(`${link} validation: is not blacklisted`);

    if (this._isLinkVisited(link)) return false;
    Logger.debug(`${link} validation: is not visited. Link is valid.`);
    return true;
  }

  _isLinkVisited(link) {
    return this._visitedSet.has(link);
  }
}

class Crawler {
  static _RECURSION_DEPTH_LIMIT = 100;
  static _DELAY_TIME_MS = 250;
  static _MIN_PARAGRAPH_LENGTH = 10;
  constructor(url, id = "") {
    this._url = url.replace(/^http(s)?/, "http");
    this._id = id;
    Logger.info(
      `Created Crawler instance with following parameters: url - ${url}, id - ${id}`
    );
    this._visited = new Set();
    this._urlValidator = new URLValidator(this._visited);
  }

  async _fetchURL(url) {
    Logger.info(`Fetching ${url}`);
    return fetch(url)
      .then((res) => res.text())
      .catch((err) => {
        throw err;
      });
  }

  async _getDocument(url) {
    try {
      if (url.startsWith("/")) {
        if (this._url.endsWith("/")) 
            url = url.substring(1);
        url = this._url + url;
      }
      const html = await this._fetchURL(url);
      return parse(html);
    } catch {
      throw new Error(`Could not fetch document at ${url}`);
    }
  }

  async _extractData(document) {
    const title = document.querySelector("title").textContent;
    const links = document
      .querySelectorAll("a")
      .map((link) => link.getAttribute("href"));
    const content = document.querySelectorAll("p").map((p) => p.textContent);
    return {
      title,
      links,
      content,
    };
  }

  _addVisited(url) {
    this._visited.add(url);
  }

  async _navigate(url, recursionDepth = 1) {
    if (recursionDepth < Crawler._RECURSION_DEPTH_LIMIT) {
      try {
        Logger.debug(`Recursion depth: ${recursionDepth}`);
        await setTimeout(Crawler._DELAY_TIME_MS);
        await this._getDocument(url).then(async (document) => {
          const { title, links, content } = await this._extractData(
            document
          );
          Logger.info(
            `Current document: title - ${title}, found links count: ${links.length}`
          );
          Logger.debug(`Links visited: ${this._visited.size}`);
          this._addVisited(url);
          for (const link of links) {
            if (this._urlValidator.validate(link)) {
              Logger.info(
                `Picked valid link ${link} that will be navigated through`
              );
              await this._navigate(link, recursionDepth + 1);
            } else {
              Logger.debug(`${link} is not a valid link`);
            }
          }
        });
      } catch (ex) {
        Logger.error(ex);
        return;
      }
    } else {
      Logger.warn(
        `Hit recursion depth limit of ${_RECURSION_DEPTH_LIMIT} for link ${url}`
      );
    }
  }

  async navigate() {
    await this._navigate(this._url);
  }
}

async function main() {
  const formatter = (message, context) => {
    message.unshift(`[${context.level.name}] ${new Date().toUTCString()}`);
  };
  Logger.useDefaults({
    defaultLevel: Logger.INFO,
    formatter: formatter,
  });

  const args = process.argv.slice(2);
  checkArgs(args);

  const url = args[0];
  const crawler = new Crawler(url);
  crawler.navigate();
}

main();
