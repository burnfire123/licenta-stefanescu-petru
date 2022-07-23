import fetch from "node-fetch";
import Logger from "js-logger";

export default class GatewayService {
    constructor(gatewayUrl) {
        this._gatewayUrl = gatewayUrl;
    }

    async addPublication(publication) {
        const {name, url} = publication;
        Logger.info(`Adding publication ${name} at ${url}`);
        return fetch(this._gatewayUrl + "/publication", {
            method: "POST",
            body: JSON.stringify({name, url}),
            headers: { 'Content-Type': 'application/json' }
        }).then(res=> {
            if(!res.ok) {
                Logger.error(res.statusText);
                throw new Error(res.statusText);
            }
        });
    }
}