import { PrismaClient } from "@prisma/client";
import IValidatorConstraints from "../models/IValidatorConstraints";
import validate from "validate.js";
import * as express from "express";
import _ from "lodash";


export interface IService<Entity> {
    constraints: IValidatorConstraints;
    entityName: EntityName;
    dbConnection: PrismaClient;
    getAll(): Promise<Entity[]>;
    findById(id: string): Promise<Entity>;
    delete(id: string): Promise<Entity>;
    update(id: string, data: Entity): Promise<Entity>;
    create(data: Entity): Promise<Entity>;
    mapHTTPRoutes(app: express.Express): void;
};

export type EntityName = "publication" | "article" | "crawler" | "contentFilterRule" | "rejectedContent" | "user" | "permission" | "role";

export class Service<Entity> implements IService<Entity> {
    entityName: EntityName;
    constraints: IValidatorConstraints;
    includedChildren: { [key: string]: boolean } = {};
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
    create(data: Entity): Promise<Entity> {
        const errors = this.validate(data);
        if (errors) {
            throw new Error(`Validation Error(${this.entityName}): ${JSON.stringify(errors)}`);
        }
        return this.entity.create({
            data
        });
    }
    async update(id: string, data: Entity): Promise<Entity> {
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
    async delete(id: string): Promise<Entity> {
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
    findById(id: string): Promise<Entity> {
        const options: any = {
            where: {
                id
            }
        };
        if (!(_.isEmpty(this.includedChildren))) {
            options.include = this.includedChildren;
        }
        return this.entity.findUnique(options);
    }
    getAll(): Promise<Entity[]> {
        const options: any = {};
        if (!(_.isEmpty(this.includedChildren))) {
            options.include = this.includedChildren;
        }
        return this.entity.findMany(options);
    }
    protected customValidation(data: any, constraints: IValidatorConstraints) {
        return validate(data, constraints, {
            fullMessages: true
        });
    }
    protected validate(entity: Entity): Entity {
        return this.customValidation(entity, this.constraints);
    }
}