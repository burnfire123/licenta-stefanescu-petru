import axios from "axios";
import Logger from "js-logger";
import { ARTICLES_QUEUE } from "./common.js";

export default class GatewayService {
    constructor(gatewayHTTPUrl, rmqChannel) {
        this._gatewayHTTPUrl = gatewayHTTPUrl;
        this._rmqChannel = rmqChannel;
    }

    async _asyncHTTPWrapper(path, method, body) {
        return axios.request(this._gatewayHTTPUrl + path, {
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
        }).then(res=>res.data);
    }

    _asyncRMQWrapper(routingKey, data) {
        return this._rmqChannel.sendToQueue(routingKey, Buffer.from(JSON.stringify(data)));
    }

    async addPublication(publication) {
        const { name, url, crawlerId } = publication;
        Logger.info(`Adding publication ${name} at ${url}`);
        return this._asyncHTTPWrapper("/publication", "POST", {CrawlerId: crawlerId, Name: name, Url: url});
    }

    async sendArticle(article) {
        const {title, url, content, publicationId} = article;
        Logger.info(`Sending article ${title} at ${url}`);
        return this._asyncRMQWrapper(ARTICLES_QUEUE, {Name: title, Url: url, Content: content, PublicationId: publicationId});
    }
}