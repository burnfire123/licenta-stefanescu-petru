"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
function runPartyIntegrationTests(app) {
    describe('Party Integration Tests', function () {
        describe('POST /party', () => {
            it('should create a new party', async function () {
                const party = {
                    name: "Test Party",
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .post('/party')
                    .send(party);
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.have.property('id');
                chai_1.expect(res.body).to.have.property('name');
                chai_1.expect(res.body).to.have.property('image');
                chai_1.expect(res.body.name).to.equal(party.name);
                chai_1.expect(res.body.image).to.equal(party.image);
            });
            it('should return 400 if party is missing name', async function () {
                const party = {
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .post('/party')
                    .send(party);
                chai_1.expect(res).to.have.status(400);
            });
            it('should return 400 if party is missing image', async function () {
                const party = {
                    name: "Test Party",
                };
                const res = await chai_1.request(app)
                    .post('/party')
                    .send(party);
                chai_1.expect(res).to.have.status(400);
            });
        });
        describe('GET /party', () => {
            it('should return all parties', async function () {
                const res = await chai_1.request(app)
                    .get('/party');
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.be.an('array');
                chai_1.expect(res.body).to.have.length.greaterThan(0);
            });
        });
        describe('GET /party/:id', () => {
            it('should return a party', async function () {
                const res = await chai_1.request(app)
                    .get('/party/12');
                chai_1.expect(res).to.have.status(200);
            });
            it('should return 404 if party does not exist', async function () {
                const res = await chai_1.request(app)
                    .get('/party/100');
                chai_1.expect(res).to.have.status(404);
            });
        });
        describe('PUT /party/:id', () => {
            it('should update a party', async function () {
                const party = {
                    name: "Test Party",
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .put('/party/12')
                    .send(party);
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.have.property('id');
                chai_1.expect(res.body).to.have.property('name');
                chai_1.expect(res.body).to.have.property('image');
                chai_1.expect(res.body.name).to.equal(party.name);
                chai_1.expect(res.body.image).to.equal(party.image);
            });
            it('should return 400 if party is missing name', async function () {
                const party = {
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .put('/party/12')
                    .send(party);
                chai_1.expect(res).to.have.status(400);
            });
            it('should return 400 if party is missing image', async function () {
                const party = {
                    name: "Test Party",
                };
                const res = await chai_1.request(app)
                    .put('/party/12')
                    .send(party);
                chai_1.expect(res).to.have.status(400);
            });
            it('should return 404 if party does not exist', async function () {
                const party = {
                    name: "Test Party",
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .put('/party/100')
                    .send(party);
                chai_1.expect(res).to.have.status(404);
            });
        });
    });
}
exports.default = runPartyIntegrationTests;
