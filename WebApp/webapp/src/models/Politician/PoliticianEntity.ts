import BaseEntity from "../BaseEntity";

export default class PoliticianEntity extends BaseEntity{
    constructor(
        public name: string,
        public image: string,
        public id?: number){
        super(id);
    }
}