import IValidatorConstraints from "../models/IValidatorConstraints";
import * as express from "express";
import _ from "lodash";
import NotFoundError from "../models/errors/NotFoundError";
import { EntityName } from "../models/EntityName";
import CreateOperation from "./operations/CreateOperation";
import UpdateOperation from "./operations/UpdateOperation";
import FindByIdOperation from "./operations/FindByIdOperation";
import GetAllOperation from "./operations/GetAllOperation";
import DeleteOperation from "./operations/DeleteOperation";
import { Collection, Db, ObjectId, WithId } from "mongodb";

export interface ICreateService<Entity> {
  create(data: Entity): Promise<Entity>;
}

export interface IGetAllService<Entity> {
  getAll(): Promise<WithId<Entity>[]>;
}

export interface IFindByIdService<Entity> {
  findById(id: ObjectId): Promise<WithId<Entity>>;
}

export interface IDeleteService<Entity> {
  delete(id: ObjectId): Promise<Entity>;
}

export interface IUpdateService<Entity> {
  update(id: ObjectId, data: Entity): Promise<Entity>;
}

export interface ICRUDService<Entity>
  extends
  ICreateService<Entity>,
  IUpdateService<Entity>,
    IGetAllService<Entity>,
    IFindByIdService<Entity>,
    IDeleteService<Entity> {
  mapHTTPRoutes(app: express.Express): void;
}

export abstract class CRUDService<Entity> implements ICRUDService<Entity> {
  protected createOperation: CreateOperation<Entity> = new CreateOperation<Entity>(
    this.dbConnection,
    this.entityName,
    this.constraints,
  );
  protected updateOperation: UpdateOperation<Entity> = new UpdateOperation<Entity>(
    this.dbConnection,
    this.entityName,
    this.constraints
  );
  protected findByIdOperation: FindByIdOperation<WithId<Entity>> = new FindByIdOperation(
    this.dbConnection,
    this.entityName,
    this.constraints,
    this.includedChildren
  );
  protected getAllOperation: GetAllOperation<Entity> = new GetAllOperation<Entity>(
    this.dbConnection,
    this.entityName,
    this.constraints,
    this.includedChildren
  );
  protected deleteOperation: DeleteOperation<Entity> = new DeleteOperation<Entity>(
    this.dbConnection,
    this.entityName
  );
  protected collection: Collection;
  constructor(
    protected dbConnection: Db,
    protected entityName: EntityName,
    protected constraints: IValidatorConstraints,
    protected includedChildren: { [key: string]: any } = {}
  ) {
  }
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
        const results = await this.findById(new ObjectId(req.params.id));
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
        const results = await this.delete(new ObjectId(req.params.id));
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
    app.put(`/${this.entityName}/:id`, async (req, res, next) => {
      try {
        const results = await this.update(new ObjectId(req.params.id), req.body);
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
  }
  create(data: Entity & { currentUser?: any }): Promise<Entity> {
    return this.createOperation.execute(data);
  }
  update(id: ObjectId, data: Entity & { currentUser?: any }): Promise<Entity> {
    return this.updateOperation.execute({ ...data, _id: id });
  }
  delete(id: ObjectId): Promise<Entity> {
    return this.deleteOperation.execute(id);
  }
  findById(id: ObjectId): Promise<WithId<Entity>> {
    return this.findByIdOperation.execute(id);
  }
  getAll(): Promise<WithId<Entity>[]> {
    return this.getAllOperation.execute();
  }
}
