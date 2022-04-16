import PoliticianEntity from "../../models/Politician/PoliticianEntity";

export interface IProps{
    politician: PoliticianEntity
}

export const PoliticianComponent = (props: IProps) => {
    const {name, image} = props.politician;
    return (
        <div>
            <h1>{name}</h1>
            <img src={image} width={100}></img>
        </div>
    );
};