import Logger from "js-logger";
import { URLValidator } from "./URLValidator.js";
import { EventEmitter } from 'node:events';
import puppeteer, { Page } from 'puppeteer';
import { setTimeout } from "node:timers/promises";

export class RecursiveCrawler {
  static _RECURSION_DEPTH_LIMIT = 100;
  static _DELAY_TIME_MS = 2000;
  static _MIN_PARAGRAPH_LENGTH = 20;
  constructor(url, payloadQueue, articleSender, configs, id = "") {
    this._url = url;
    this._id = id;
    Logger.info(
      `Created Crawler instance with following parameters: url - ${url}, id - ${id}`
    );
    this._visited = new Set();
    this._urlValidator = new URLValidator(this._visited, this._url, configs);
    this._eventEmitter = new EventEmitter();
    this._payloadQueue = payloadQueue;
    this._subscribeArticleSender(articleSender);
  }

  _addVisited(url) {
    this._visited.add(url);
  }

  _sendPayload(payload) {
    this._payloadQueue.push(payload);
    this._eventEmitter.emit("payloadAdded");
  }

  _subscribeArticleSender(articleSender) {
    this._eventEmitter.on("payloadAdded", () => {
      articleSender.sendArticle();
    });
  }

  async init() {
    const browser = await puppeteer.launch({
      headless: false
    });
    const page = await browser.newPage();
    page.on("close", () => process.exit(0));
    return page;
  }

  /**
   * 
   * @param {Page} page 
   */
  async navigate(page) {
    const navigationStack = [this._url];
    do {
      const urlToVisit = navigationStack.pop();
      const validationResult = this._urlValidator.validate(urlToVisit);
      if (validationResult === true) {
        this._addVisited(urlToVisit);

        await page.goto(urlToVisit);
        const links = await page.$$eval("a", elems => elems.map(elem => elem.href));
        const filteredLinks = new Set(links.filter(link => link.startsWith(this._url)));
        const paragraphs = await page.$$eval("p", elems => elems.map(elem => elem.innerText));
        const title = await page.$eval("title", elem => elem.innerText);
        this._sendPayload({
          title,
          url: urlToVisit,
          content: paragraphs
        });
        Logger.log(`Visited ${urlToVisit}`);
        navigationStack.push(...filteredLinks);

        await setTimeout(3000);
      } else {
        Logger.error(validationResult.message);
      }
    }
    while (navigationStack.length !== 0);
    await page.close();
  }
}
