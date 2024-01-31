export type WithId<T, IdType = string> = T & { id: IdType, _id?: IdType };
