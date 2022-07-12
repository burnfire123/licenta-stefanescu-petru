import EntityBuilder from "../EntityBuilder";
import Membership from "../Membership/Membership";
import Party from "./Party";

export default class PartyBuilder implements EntityBuilder<Party> {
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
    setId(id: number): PartyBuilder {
        this.parts.id = id;
        return this;
    }
    setName(name: string): PartyBuilder {
        this.parts.name = name;
        return this;
    }
    setImage(image: string): PartyBuilder {
        this.parts.image = image;
        return this;
    }
    setMemberships(memberships: Membership[]): PartyBuilder {
        this.parts.memberships = memberships;
        return this;
    }
    build(): Party {
        return new Party(this.parts.id, this.parts.name, this.parts.image, this.parts.memberships);
    }

}