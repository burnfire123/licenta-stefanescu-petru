import { Provider } from "@nestjs/common";
import { EventEmitter } from "stream";

export const learnerEventEmitterProvider: Provider = {
  provide: "learnerEventEmitter",
  useValue: new EventEmitter(),
};
