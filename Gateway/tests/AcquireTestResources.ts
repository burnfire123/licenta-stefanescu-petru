import { initTestDBConnection } from "../constants";

export default async function acquireTestResources() {
    await initTestDBConnection();
}