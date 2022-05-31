"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
function runPoliticianIntegrationTests(app) {
    describe('Politician Integration Tests', function () {
        describe('POST /politician', () => {
            it('should create a new politician', async function () {
                const politician = {
                    name: "Test Politician",
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .post('/politician')
                    .send(politician);
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.have.property('id');
                chai_1.expect(res.body).to.have.property('name');
                chai_1.expect(res.body).to.have.property('image');
                chai_1.expect(res.body.name).to.equal(politician.name);
                chai_1.expect(res.body.image).to.equal(politician.image);
            });
            it('should return 400 if politician is missing name', async function () {
                const politician = {
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .post('/politician')
                    .send(politician);
                chai_1.expect(res).to.have.status(400);
            });
            it('should return 400 if politician is missing image', async function () {
                const politician = {
                    name: "Test Politician",
                };
                const res = await chai_1.request(app)
                    .post('/politician')
                    .send(politician);
                chai_1.expect(res).to.have.status(400);
            });
        });
        describe('GET /politician', () => {
            it('should return all politicians', async function () {
                const res = await chai_1.request(app)
                    .get('/politician');
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.be.an('array');
                chai_1.expect(res.body).to.have.length.greaterThan(0);
            });
        });
        describe('GET /politician/:id', () => {
            it('should return a politician', async function () {
                const res = await chai_1.request(app)
                    .get('/politician/8');
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.have.property('id');
                chai_1.expect(res.body).to.have.property('name');
                chai_1.expect(res.body).to.have.property('image');
                chai_1.expect(res.body.name).to.equal('Test Politician');
                chai_1.expect(res.body.image).to.equal('blob image');
            });
            it('should return 404 if politician does not exist', async function () {
                const res = await chai_1.request(app)
                    .get('/politician/2');
                chai_1.expect(res).to.have.status(404);
            });
        });
        describe('PUT /politician/:id', () => {
            it('should update a politician', async function () {
                const politician = {
                    name: "Test Politician",
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .put('/politician/8')
                    .send(politician);
                chai_1.expect(res).to.have.status(200);
                chai_1.expect(res.body).to.have.property('id');
                chai_1.expect(res.body).to.have.property('name');
                chai_1.expect(res.body).to.have.property('image');
                chai_1.expect(res.body.name).to.equal(politician.name);
                chai_1.expect(res.body.image).to.equal(politician.image);
            });
            it('should return 400 if politician is missing name', async function () {
                const politician = {
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .put('/politician/8')
                    .send(politician);
                chai_1.expect(res).to.have.status(400);
            });
            it('should return 400 if politician is missing image', async function () {
                const politician = {
                    name: "Test Politician",
                };
                const res = await chai_1.request(app)
                    .put('/politician/8')
                    .send(politician);
                chai_1.expect(res).to.have.status(400);
            });
            it('should return 404 if politician does not exist', async function () {
                const politician = {
                    name: "Test Politician",
                    image: "blob image"
                };
                const res = await chai_1.request(app)
                    .put('/politician/2')
                    .send(politician);
                chai_1.expect(res).to.have.status(404);
            });
        });
    });
}
exports.default = runPoliticianIntegrationTests;
