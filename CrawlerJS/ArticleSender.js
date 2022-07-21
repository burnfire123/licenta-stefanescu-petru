import fetch from "node-fetch";

export class ArticleSender {
    constructor(payloadQueue) {
        this._payloadQueue = payloadQueue;
    }

    sendArticle() {
        console.log("Sending article");
        const payload = this._payloadQueue.pop();
        console.log(payload);
    }
}