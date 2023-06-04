import { Channel } from "amqplib";

export default interface IRMQService {
    mapRMQMethods(channel: Channel);
}