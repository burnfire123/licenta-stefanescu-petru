import { Module } from '@nestjs/common';
import { RabbitmqService } from './services/rabbitmq.service';
import { rmqProvider } from './rmqprovider';

@Module({
  providers: [RabbitmqService, rmqProvider],
  exports: [RabbitmqService]
})
export class RabbitmqModule { }
