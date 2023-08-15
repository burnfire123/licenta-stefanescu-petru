import { Channel } from "amqplib";

export interface IRMQService {
  rmqConnection: Channel;
  mapRMQMethods();
}
