import { forwardRef, Module } from "@nestjs/common";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { ArticlesModule } from "../articles/articles.module";
import { RabbitMQEventsHandler } from "./handlers/rabbitmq/rabbitmq.handler";

@Module({
	imports: [
		EventEmitterModule.forRoot(),
		forwardRef(()=>ArticlesModule),
	],
	providers: [
		RabbitMQEventsHandler,
	],
})
export class EventsModule { }
