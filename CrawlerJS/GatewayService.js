import fetch from "node-fetch";
import Logger from "js-logger";

export default class GatewayService {
    constructor(gatewayUrl) {
        this._gatewayUrl = gatewayUrl;
    }

    async _asyncWrapper(path, method, body) {
        return fetch(this._gatewayUrl + path, {
            method: method,
            body: JSON.stringify(body),
            headers: { 'Content-Type': 'application/json' }
        }).then(res=> {
            if(!res.ok) {
                Logger.error(res.statusText);
                throw new Error(res.statusText);
            }
            return res;
        }).then(res=> res.json());
    }

    async addPublication(publication) {
        const {name, url} = publication;
        Logger.info(`Adding publication ${name} at ${url}`);
        return this._asyncWrapper("/publication", "POST", {name, url});
    }

    async sendArticle(article) {
        const {title, url, content} = article;
        Logger.info(`Sending article ${title} at ${url}`);
        return this._asyncWrapper("/article", "POST", {title, url, content});
    }
}