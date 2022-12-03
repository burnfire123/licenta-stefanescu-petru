import { getConnection } from "npm:typeorm";

export default async function freeTestResources() {
    await getConnection("test").close();
}