import { PrismaClient } from "@prisma/client";
import IValidatorConstraints from "../models/IValidatorConstraints";
import validate from "validate.js";
import * as express from "express";
import _ from "lodash";
import NotFoundError from "../models/errors/NotFoundError";
import ValidationError from "../models/errors/ValidationError";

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
}

export type EntityName =
  | "publication"
  | "article"
  | "crawler"
  | "contentFilterRule"
  | "rejectedContent"
  | "user"
  | "permission"
  | "role"
  | "crawlerConfig";
  
export class Service<Entity> implements IService<Entity> {
  entityName: EntityName;
  constraints: IValidatorConstraints;
  includedChildren: { [key: string]: any } = {};
  constructor(public dbConnection: PrismaClient) {}
  mapHTTPRoutes(app: express.Express): void {
    app.post(`/${this.entityName}`, async (req, res, next) => {
      try {
        const results = await this.create(req.body);
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
    app.get(`/${this.entityName}s`, async (_req, res, next) => {
      try {
        const results = await this.getAll();
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
    app.get(`/${this.entityName}/:id`, async (req, res, next) => {
      try {
        const results = await this.findById(req.params.id);
        if (!results) {
          throw new NotFoundError(this.entityName);
        }
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
    app.delete(`/${this.entityName}/:id`, async (req, res, next) => {
      try {
        const results = await this.delete(req.params.id);
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
    app.put(`/${this.entityName}/:id`, async (req, res, next) => {
      try {
        const results = await this.update(req.params.id, req.body);
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
  }
  create(data: Entity): Promise<Entity> {
    const errors = this.validate(data);
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    return this.entity.create({
      data: { ...data, currentUser: undefined },
      include: this.includedChildren
    });
  }
  async update(id: string, data: Entity): Promise<Entity> {
    const errors = this.validate(data);
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    const found = await this.findById(id);
    if (!found) {
      throw new NotFoundError(this.entityName);
    }
    return this.entity.update({
      where: {
        id,
      },
      data: {...data, currentUser: undefined },
    });
  }
  async delete(id: string): Promise<Entity> {
    const found = await this.findById(id);
    if (!found) {
      throw new NotFoundError(this.entityName);
    }
    return this.entity.delete({
      where: {
        id,
      },
    });
  }
  get entity(): any {
    return this.dbConnection[this.entityName];
  }
  findById(id: string): Promise<Entity> {
    const options: any = {
      where: {
        id,
      },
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
      fullMessages: true,
    });
  }
  protected validate(entity: Entity): Entity {
    return this.customValidation(entity, this.constraints);
  }
}
