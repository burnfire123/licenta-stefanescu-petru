from ConfigManager import ConfigManager
from GatewayService import GatewayService
from Repository import Repository
import asyncio

async def handle_gateway(gateway: GatewayService):
    await gateway.start()


async def main():
    config_manager = ConfigManager("config.yaml")
    learner_config = dict(config_manager["learner"])
    gateway_config = config_manager["gateway"]
    repositories = {
        "TrainData": Repository(),
        "Target": Repository(),
        "Article": Repository(),
    }
    gateway = GatewayService(learner_config["id"], learner_config["token"], gateway_config["host"], gateway_config["ws_port"], gateway_config["http_port"], repositories, learner_config)
    await handle_gateway(gateway)


if __name__ == "__main__":
    asyncio.run(main())
