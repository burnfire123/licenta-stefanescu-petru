from ConfigManager import ConfigManager
from GatewayService import GatewayService
from Learner import Learner
from Repository import Repository
import asyncio

async def handle_gateway(gateway: GatewayService):
    await gateway.start()

async def handle_learner(learner: Learner):
    await learner.start()


async def main():
    config_manager = ConfigManager("config.yaml")
    learner_config = dict(config_manager["learner"])
    gateway_config = config_manager["gateway"]
    repositories = {
        "TrainData": Repository(),
        "Target": Repository(),
        "Article": Repository(),
    }
    gateway_service = GatewayService(learner_config["id"], learner_config["token"], gateway_config["host"], gateway_config["ws_port"], gateway_config["http_port"], repositories, learner_config)
    learner = Learner(repositories, learner_config, gateway_service)
    try:
        await asyncio.gather(handle_gateway(gateway_service), handle_learner(learner))
    except asyncio.exceptions.CancelledError:
        print("\nGoodbye!")


if __name__ == "__main__":
    asyncio.run(main())
