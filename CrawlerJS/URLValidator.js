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
  constructor(visitedSet, url, configs) {
    this._url = url;
    this._visitedSet = visitedSet;
    const urlBlacklistConfig = JSON.parse(configs.find(config => config.name === "url_blacklist")?.value.replace(/'/g, "\"") || []);
    this._urlBlacklist = urlBlacklistConfig;
  }

  _isURLOnSameDomain(url) {
    const providedUrlTransformed = url.replace(/^http(s)?/, "http");
    const rootUrlTransformed = this._url.replace(/^https?/, "http");
    return providedUrlTransformed.startsWith(rootUrlTransformed);
  }

  /**
   * 
   * @param {string} link 
   * @returns 
   */
  _isBlacklisted(link) {
    return !!this._urlBlacklist.find((l) => link.includes(l));
  }

  validate(link) {
    if (!link)
      return NoLinkProvidedError;
    Logger.debug(`${link} validation: link is truthy `);

    if (!(this._isURLOnSameDomain(link) || link.startsWith("/")))
      return NotSameDomainError;
    Logger.debug(`${link} validation: link is on same domain`);

    if (this._isBlacklisted(link))
      return BlacklistedError;
    Logger.debug(`${link} validation: link is not blacklisted`);

    if (this._isLinkVisited(link))
      return AlreadyVisitedError;
    Logger.debug(`${link} validation: link is not visited. Link is valid.`);
    return true;
  }

  _isLinkVisited(link) {
    return this._visitedSet.has(link);
  }
}
