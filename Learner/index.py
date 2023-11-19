from typing import Type
from ConfigManager import ConfigManager
from GatewayService import GatewayService
from Learner import Learner
from repository.LowerBoundRepository import LowerBoundRepository
from repository.Repository import Repository
import asyncio

async def handle_gateway(gateway: GatewayService):
    await gateway.start()

async def handle_learner(learner: Learner):
    await learner.start()


async def main():
    config_manager = ConfigManager("config.yaml")
    learner_config = dict(config_manager["learner"])
    gateway_config = config_manager["gateway"]
    repositories: dict[str, Type[Repository]] = {
        "TrainData": LowerBoundRepository(),
        "Target": Repository(),
        "Article": Repository(),
    }
    gateway_service = GatewayService(learner_config["id"], learner_config["token"], gateway_config["host"], gateway_config["ws_port"], gateway_config["http_port"], repositories, learner_config)
    repositories["TrainData"].threshold = learner_config["min_train_data_amount"]
    learner = Learner(repositories, learner_config, gateway_service)
    try:
        await asyncio.gather(handle_gateway(gateway_service), handle_learner(learner))
    except asyncio.exceptions.CancelledError:
        print("\nGoodbye!")


if __name__ == "__main__":
    asyncio.run(main())
