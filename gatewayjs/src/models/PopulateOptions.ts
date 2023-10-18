export type PopulateOptions = {
  path: string;
  populate: string | PopulateOptions | (string | PopulateOptions)[];
};
