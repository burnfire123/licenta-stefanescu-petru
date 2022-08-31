import blacklisted_links from "./links_blacklist.js";
import Logger from "js-logger";

export class URLValidator {
  constructor(visitedSet, url) {
    this._url = url;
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
    if (!link)
      return false;
    Logger.debug(`${link} validation: is truthy `);

    if (!(this._isURLOnSameDomain(link) || link.startsWith("/")))
      return false;
    Logger.debug(`${link} validation: is on same domain`);

    if (this._isBlacklisted(link))
      return false;
    Logger.debug(`${link} validation: is not blacklisted`);

    if (this._isLinkVisited(link))
      return false;
    Logger.debug(`${link} validation: is not visited. Link is valid.`);
    return true;
  }

  _isLinkVisited(link) {
    return this._visitedSet.has(link);
  }
}
