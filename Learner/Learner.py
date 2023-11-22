import asyncio
from typing import Any, Type
from GatewayService import GatewayService
from repository.Repository import Repository


class Learner:
    def __init__(self, repositories: dict[str, Type[Repository]], configs: dict[str, Any], gateway_service: GatewayService):
        self.__repositories = repositories
        self.__configs = configs
        self.__gateway_service = gateway_service
    
    async def __run(self):
        print("Training")
        await self.__update_status("training")
        await asyncio.sleep(5)
        print("Training done")

    async def __update_status(self, status):
        await self.__gateway_service.send_update_learner_message(status)
    
    def __training_wait_condition(self) -> bool:
        return not self.__repositories["TrainData"].condition_predicate
    
    async def __before_training(self):
        await asyncio.sleep(1)
        if self.__training_wait_condition():
            required = self.__repositories["TrainData"].threshold
            current = self.__repositories["TrainData"].count
            print(f"Waiting for enough training data. {required=}, {current=}")
            await self.__update_status("waiting_train_data")
            async with self.__repositories["TrainData"].condition:
                await self.__repositories["TrainData"].wait_for_threshold()
            print("Gathered enough training data")
    
    async def start(self):
        while True:
            await self.__before_training()
            await self.__run()
            await self.__update_status("idle")
            await self.__gateway_service.send_update_learner_message("idle")
            await asyncio.sleep(1)
