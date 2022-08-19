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
        }).then(async res=> {
            if(!res.ok) {
                const responseBody = JSON.stringify((await res.json()).message);
                const message = `${res.statusText}. ${responseBody}`;
                Logger.error(message);
                throw new Error(message);
            }
            return res;
        }).then(res=> res.json());
    }

    async addPublication(publication) {
        const {name, url, dataSource} = publication;
        Logger.info(`Adding publication ${name} at ${url}`);
        return this._asyncWrapper("/publication", "POST", {name, url, dataSource});
    }

    async sendArticle(article) {
        const {title, url, content} = article;
        Logger.info(`Sending article ${title} at ${url}`);
        return this._asyncWrapper("/article", "POST", {title, url, content});
    }
}