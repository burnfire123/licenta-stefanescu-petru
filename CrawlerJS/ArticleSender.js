export class ArticleSender {
    constructor(payloadQueue, gatewayService) {
        this._payloadQueue = payloadQueue;
        this._gatewayService = gatewayService;
    }

    sendArticle() {
        console.log("Sending article");
        const payload = this._payloadQueue.pop();
    }
}