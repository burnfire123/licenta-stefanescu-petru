import EntityBuilder from "../EntityBuilder.ts";
import Membership from "../Membership/Membership.ts";
import Politician from "./Politician.ts";

export default class PoliticianBuilder implements EntityBuilder<Politician> {
    private parts: {
        id?: number;
        name: string;
        image: string;
        memberships: Membership[];
    };
    constructor() {
        this.parts = {
            name: '',
            image: '',
            memberships: []
        };
    }
    setId(id: number): PoliticianBuilder {
        this.parts.id = id;
        return this;
    }
    setName(name: string): PoliticianBuilder {
        this.parts.name = name;
        return this;
    }
    setImage(image: string): PoliticianBuilder {
        this.parts.image = image;
        return this;
    }
    setMemberships(memberships: Membership[]): PoliticianBuilder {
        this.parts.memberships = memberships;
        return this;
    }
    build(): Politician {
        return new Politician(this.parts.id, this.parts.name, this.parts.image, this.parts.memberships);
    }
}