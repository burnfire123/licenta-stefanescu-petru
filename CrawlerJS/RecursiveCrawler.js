import axios from 'axios';
import { parse } from "node-html-parser";
import { setTimeout } from "timers/promises";
import Logger from "js-logger";
import { URLValidator, URLValidatorError } from "./URLValidator.js";
import { EventEmitter } from 'node:events';

export class RecursiveCrawler {
  static _RECURSION_DEPTH_LIMIT = 100;
  static _DELAY_TIME_MS = 2000;
  static _MIN_PARAGRAPH_LENGTH = 20;
  constructor(url, payloadQueue, articleSender, id = "") {
    this._url = url.replace(/^http(s)?/, "http");
    this._id = id;
    Logger.info(
      `Created Crawler instance with following parameters: url - ${url}, id - ${id}`
    );
    this._visited = new Set();
    this._urlValidator = new URLValidator(this._visited, this._url);
    this._eventEmitter = new EventEmitter();
    this._payloadQueue = payloadQueue;
    this._subscribeArticleSender(articleSender);
  }

  async _fetchURL(url) {
    Logger.info(`Fetching ${url}`);
    return axios.get(url)
      .then((res) => res.data)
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
    } catch (err) {
      console.error(err);
      throw new Error(`Could not fetch document at ${url}`);
    }
  }

  async _extractData(document) {
    console.log(document);
    const title = document.querySelector("title").textContent;
    const links = document
      .querySelectorAll("a")
      .map((link) => link.getAttribute("href"));
    const paragraphs = document.querySelectorAll("p")
      .map((p) => {
        return {
          text: p.textContent
        };
      })
      .filter((p) => p.text.length > RecursiveCrawler._MIN_PARAGRAPH_LENGTH);
    
    return {
      title,
      links,
      content: paragraphs,
    };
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

  async _navigate(url, recursionDepth = 1) {
    if (recursionDepth < RecursiveCrawler._RECURSION_DEPTH_LIMIT) {
      try {
        Logger.debug(`Recursion depth: ${recursionDepth}`);
        await setTimeout(RecursiveCrawler._DELAY_TIME_MS);
        await this._getDocument(url).then(async (document) => {
          const { title, links, content } = await this._extractData(document);
          this._sendPayload({
            title,
            url,
            content
          });
          Logger.info(
            `Current document: title - ${title}, found links count: ${links.length}`
          );
          Logger.debug(`Links visited: ${this._visited.size}`);
          this._addVisited(url);
          for (const link of links) {
            try {
              this._urlValidator.validate(link);
              Logger.info(
                `Picked valid link ${link} that will be navigated through`
              );
              await this._navigate(link, recursionDepth + 1);
            } catch (err) {
              if (err instanceof URLValidatorError) {
                Logger.info(`${link} is not valid. Message: ${err.message}`);
              } else {
                throw err;
              }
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
