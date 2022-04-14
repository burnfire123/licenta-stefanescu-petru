import Politician from '../../models/Politician/Politician';

export default class Party {
    name: string;
    image: string;
    members: Politician[];
    constructor(name: string, image: string) {
        this.name = name;
        this.image = image;
        this.members = [];
    }
}