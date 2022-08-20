import axios from "axios";
import Logger from "js-logger";

export default class GatewayService {
    constructor(gatewayUrl) {
        this._gatewayUrl = gatewayUrl;
    }

    async _asyncWrapper(path, method, body) {
        return axios.request(this._gatewayUrl + path, {
            method: method,
            data: JSON.stringify(body),
            headers: { 'Content-Type': 'application/json' }
        }).then(async res=> {
            if(!res.statusText === "OK") {
                const responseBody = JSON.stringify(res.data);
                const message = `${res.statusText}. ${responseBody}`;
                Logger.error(message);
                throw new Error(message);
            }
            return res;
        });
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