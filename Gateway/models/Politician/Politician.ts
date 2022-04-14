import Party from "../Party/Party";

export default class Politician {
    name: string;
    image: string;
    currentParty?: Party;
    constructor(name: string, image: string, currentParty?: Party) {
        this.name = name;
        this.image = image;
        this.currentParty = currentParty;
    }
}