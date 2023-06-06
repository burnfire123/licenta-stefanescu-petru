import { PrismaClient } from "@prisma/client";
import IValidatorConstraints from "../models/IValidatorConstraints";
import validate from "validate.js";
import * as express from "express";


export interface IService {
    constraints: IValidatorConstraints;
    entityName: EntityName;
    dbConnection: PrismaClient;
    getAll(): Promise<any[]>;
    findById(id: string): Promise<any>;
    delete(id: string): Promise<any>;
    update(id: string, data: any): Promise<any>;
    create(data: any): Promise<any>;
    mapHTTPRoutes(app: express.Express): void;
};

export type EntityName = "publication" | "article" | "crawler" | "contentFilterRule";

export class Service implements IService {
    entityName: EntityName;
    constraints: IValidatorConstraints;
    constructor(public dbConnection: PrismaClient) { }
    mapHTTPRoutes(app: express.Express): void {
        app.post(`/${this.entityName}`, (req, res, next) => {
            this.create(req.body).then(results => res.send(results)).catch(next);
        });
        app.get(`/${this.entityName}s`, (_req, res, next) => {
            this.getAll().then(results => res.send(results)).catch(next);
        });
        app.get(`/${this.entityName}/:id`, (req, res, next) => {
            this.findById(req.params.id).then(results => res.send(results)).catch(next);
        });
        app.delete(`/${this.entityName}/:id`, (req, res, next) => {
            this.delete(req.params.id).then(results => res.send(results)).catch(next);
        });
        app.put(`/${this.entityName}/:id`, (req, res, next) => {
            this.update(req.params.id, req.body).then(results => res.send(results)).catch(next);
        });
    }
    create(data: any): Promise<any> {
        const errors = this.validate(data);
        if (errors) {
            throw new Error(`Validation Error(${this.entityName}): ${JSON.stringify(errors)}`);
        }
        return this.entity.create({
            data
        });
    }
    async update(id: string, data: any): Promise<any> {
        const errors = this.validate(data);
        if (errors) {
            throw new Error(`Validation Error(${this.entityName}): ${JSON.stringify(errors)}`);
        }
        const found = await this.findById(id);
        if (!found) {
            return;
        }
        return this.entity.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id: string): Promise<any> {
        const found = await this.findById(id);
        if (!found) {
            return;
        }
        return this.entity.delete({
            where: {
                id
            }
        });
    }
    get entity(): any {
        return this.dbConnection[this.entityName];
    }
    findById(id: string): Promise<any> {
        return this.entity.findFirst({
            where: {
                id
            }
        });
    }
    getAll(): Promise<any[]> {
        return this.entity.findMany();
    }
    protected customValidation(data: any, constraints: IValidatorConstraints) {
        return validate(data, constraints, {
            fullMessages: true
        });
    }
    protected validate(entity: any): any {
        return this.customValidation(entity, this.constraints);
    }
}