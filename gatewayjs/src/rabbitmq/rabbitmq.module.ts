import { Module } from "@nestjs/common";
import { RabbitmqService } from "./services/rabbitmq.service";
import { rmqChannelProvider, rmqConnectionProvider } from "./rmqprovider";
import { ConfigurationModule } from "../configuration/configuration.module";
import { EventsModule } from "../events/events.module";

@Module({
	imports: [ConfigurationModule, EventsModule],
	providers: [RabbitmqService, rmqChannelProvider, rmqConnectionProvider],
	exports: [RabbitmqService],
})
export class RabbitmqModule { }
