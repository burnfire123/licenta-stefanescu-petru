import { Module } from '@nestjs/common';
import { learnerEventEmitterProvider } from './providers/learner.event-emitter';

@Module({
	providers: [learnerEventEmitterProvider],
	exports: [learnerEventEmitterProvider]
})
export class EventEmittersModule { }
