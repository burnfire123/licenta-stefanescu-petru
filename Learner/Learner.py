import asyncio
from typing import Any
from Repository import Repository


class Learner:
    def __init__(self, repositories: dict[str, Repository], configs: dict[str, Any]):
        self.__repositories = repositories
        self.__configs = configs
    
    async def start(self):
        while True:
            trainData = len(self.__repositories["TrainData"].getall().values())
            print(trainData)
            await asyncio.sleep(1)
