import { Membership } from "../../models/index.ts";
import DenoDBRepo from "../DenoDBRepo.ts";

export default class MembershipDenoDBRepo extends DenoDBRepo<Membership> {
    find(id: number): Promise<Membership | undefined> {
        return Membership.find(id);
    }

    findAll(): Promise<Membership[]> {
        return Membership.all();
    }
}