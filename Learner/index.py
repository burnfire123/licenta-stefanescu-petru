from ConfigManager import ConfigManager
from GatewayService import GatewayService
from Repository import Repository

def run():
    ...

def handle_gateway(gateway: GatewayService):
    gateway.start()


def main():
    config_manager = ConfigManager("config.yaml")
    learner_config = config_manager["learner"]
    gateway_config = config_manager["gateway"]
    repositories = {
        "TrainData": Repository(),
        "Target": Repository(),
        "Article": Repository(),
    }
    gateway = GatewayService(learner_config["id"], learner_config["token"], gateway_config["host"], gateway_config["ws_port"], gateway_config["http_port"], repositories)
    handle_gateway(gateway)


if __name__ == "__main__":
    main()
