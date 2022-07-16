import { getConnection } from "typeorm";

export default async function freeTestResources() {
    await getConnection("test").close();
}