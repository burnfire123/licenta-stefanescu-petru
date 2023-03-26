export class ArticleSender {
    constructor(payloadQueue, gatewayService, publication) {
        this._payloadQueue = payloadQueue;
        this._gatewayService = gatewayService;
        this._publication = publication;
    }

    async sendArticle() {
        console.log("Sending article");
        const payload = this._payloadQueue.pop();
        return this._gatewayService.sendArticle({...payload, publicationId: this._publication.id});
    }
}