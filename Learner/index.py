import asyncio
import yaml
from websockets.sync.client import connect

from ConfigManager import ConfigManager
from Gateway import Gateway
from Repository import Repository

def run():
    ...

async def handle_gateway(gateway: Gateway):
    gateway.start()


async def main():
    config_manager = ConfigManager("config.yaml")
    learner_config = config_manager["learner"]
    gateway_config = config_manager["gateway"]
    repositories = {
        "trainData": Repository(),
        "target": Repository(),
    }
    gateway = Gateway(learner_config["id"], learner_config["token"], gateway_config["host"], gateway_config["ws_port"], gateway_config["http_port"], repositories)
    await asyncio.gather(handle_gateway(gateway))


if __name__ == "__main__":
    asyncio.run(main())
