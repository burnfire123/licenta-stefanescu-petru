import { Provider } from "@nestjs/common";
import { EventEmitter } from "stream";

export const learnerEventEmitter: Provider = {
  provide: "learnerEventEmitter",
  useValue: new EventEmitter(),
};
