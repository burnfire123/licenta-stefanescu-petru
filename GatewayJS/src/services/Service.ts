import { PrismaClient } from "@prisma/client";
import IValidatorConstraints from "./IValidatorConstraints";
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
    // mapHTTPRoutes(app: express.Express): void;
};

export type EntityName = "publication" | "article";

export class Service implements IService {
    entityName: EntityName;
    constraints: IValidatorConstraints;
    constructor(public dbConnection: PrismaClient) { }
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
    protected validate(entity: any): any {
        return validate(entity, this.constraints, {
            fullMessages: true
        });
    }
}