import asyncio
from typing import Any
from GatewayService import GatewayService
from Repository import Repository


class Learner:
    def __init__(self, repositories: dict[str, Repository], configs: dict[str, Any], gateway_service: GatewayService):
        self.__repositories = repositories
        self.__configs = configs
        self.__gateway_service = gateway_service
    
    async def start(self):
        await asyncio.sleep(1)
        while True:
            await self.__gateway_service.send_update_learner_message("waiting_train_data")
            await asyncio.sleep(1)
            trainData = list(self.__repositories["TrainData"].getall().values())
            print(trainData)
            await self.__gateway_service.send_update_learner_message("idle")
            await asyncio.sleep(1)
