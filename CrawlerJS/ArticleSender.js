export class ArticleSender {
    constructor(payloadQueue, gatewayService, publication) {
        this._payloadQueue = payloadQueue;
        this._gatewayService = gatewayService;
        this._publication = publication;
    }

    sendArticle() {
        console.log("Sending article");
        const payload = this._payloadQueue.pop();
        this._gatewayService.sendArticle(payload);
    }
}