export class ArticleSender {
    constructor(payloadQueue) {
        this._payloadQueue = payloadQueue;
    }

    sendArticle() {
        console.log("Sending article");
    }
}