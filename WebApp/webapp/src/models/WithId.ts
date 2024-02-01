export type WithId<T, IdType = string> = T & Id<IdType>;
export type Id<IdType = string> = { id: IdType, _id?: IdType };
