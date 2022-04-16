import BaseEntity from "../BaseEntity";

export default class PartyEntity extends BaseEntity{
    constructor(
        public name: string,
        public image: string,
        public id?: number){
        super(id);
    }
}