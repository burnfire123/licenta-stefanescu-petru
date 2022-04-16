import PartyEntity from "../../models/Party/PartyEntity"

export interface IProps{
    party: PartyEntity
}

export function PartyComponent(props: IProps) {
    const {name, image} = props.party;
    return <>
        <h1>Partid: {name}</h1>
        <img src={`${image}`} width={100}></img>
    </>
}