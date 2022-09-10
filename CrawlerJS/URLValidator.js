import blacklisted_links from "./links_blacklist.js";
import Logger from "js-logger";

export class URLValidatorError extends Error {
  constructor(message) {
    super(`URL Validation Error: ${message}`);
  }
}

const NoLinkProvidedError = new URLValidatorError("No link provided or it is nullish");
const NotSameDomainError = new URLValidatorError("Provided link is not on the same domain as the root.");
const BlacklistedError = new URLValidatorError("Link contains blacklisted words");
const AlreadyVisitedError = new URLValidatorError("Link is already visited");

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
      throw NoLinkProvidedError;
    Logger.debug(`${link} validation: link is truthy `);

    if (!(this._isURLOnSameDomain(link) || link.startsWith("/")))
      throw NotSameDomainError;
    Logger.debug(`${link} validation: link is on same domain`);

    if (this._isBlacklisted(link))
      throw BlacklistedError;
    Logger.debug(`${link} validation: link is not blacklisted`);

    if (this._isLinkVisited(link))
      throw AlreadyVisitedError;
    Logger.debug(`${link} validation: link is not visited. Link is valid.`);
    return true;
  }

  _isLinkVisited(link) {
    return this._visitedSet.has(link);
  }
}
