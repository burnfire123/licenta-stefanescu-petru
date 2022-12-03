import Repo from "./AbstractRepo.ts";
import ArticleDenoDBRepo from "./ArticleRepo/ArticleDenoDBRepo.ts";
import ArticleRepo from "./ArticleRepo/ArticleRepo.ts";
import MembershipDenoDBRepo from './MembershipRepo/MembershipDenoDBRepo.ts';
import PartyDenoDBRepo from "./PartyRepo/PartyDenoDBRepo.ts";
import PoliticianDenoDBRepo from "./PoliticianRepo/PoliticianDenoDBRepo.ts";
import PublicationDenoDBRepo from "./PublicationRepo/PublicationDenoDBRepo.ts";
import MembershipRepo from "./MembershipRepo/MembershipRepo.ts";
import PartyRepo from "./PartyRepo/PartyRepo.ts";
import PoliticianRepo from "./PoliticianRepo/PoliticianRepo.ts";
import PublicationRepo from "./PublicationRepo/PublicationRepo.ts";


export {
    ArticleDenoDBRepo,
    MembershipDenoDBRepo,
    PartyDenoDBRepo,
    PoliticianDenoDBRepo,
    PublicationDenoDBRepo
};

export type {
    Repo,
    ArticleRepo,
    MembershipRepo,
    PartyRepo,
    PoliticianRepo,
    PublicationRepo
};