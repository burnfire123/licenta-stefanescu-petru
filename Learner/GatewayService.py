import requests
from CRUDMessagesHandler import CRUDMessagesHandler
import socketio

from repository.Repository import Repository


class GatewayService:
    def __init__(self, learner_id, learner_token, host, ws_port, http_port, repositories, configs: dict) -> None:
        self.__learner_id = learner_id
        self.__learner_token = learner_token
        self.__host = host
        self.__ws_port = ws_port
        self.__http_port = http_port
        configs.update(self.__acquire_learner_configs_from_gateway())
        self.__repositories: dict[str, Repository] = repositories
        self.__crudMessagesHandler = CRUDMessagesHandler(self.__repositories)
        self.__ws_client = socketio.AsyncClient(reconnection=False)

    def __acquire_learner_configs_from_gateway(self):
        gateway_request = requests.get(f"http://{self.__host}:{self.__http_port}/learner/{self.__learner_id}", headers={
            "Authorization": f"Bearer {self.__learner_token}"
        })
        if gateway_request.status_code == 403:
            raise Exception("Learner is unauthorized")
        learner_db_data = gateway_request.json()
        configs = learner_db_data["configs"]
        self.__validate_learner_configs(configs)
        result = configs
        result["min_train_data_amount"] = int(result["min_train_data_amount"])
        return result

    async def __send_message(self, *, type: str = "message", message: dict):
        await self.__ws_client.emit(type, message)

    async def send_update_learner_message(self, status: str):
        await self.__send_message(type="updateLearnerStatus", message={
            "learnerId": self.__learner_id,
            "status": status,
        })

    def __validate_learner_configs(self, configs):
        config_names = set()
        for config in configs:
            config_names.add(config)
        required_configs = ["accepted_labels", "min_train_data_amount"]
        for rc in required_configs:
            if rc not in config_names:
                raise Exception(f"Missing required config: {rc}")

    async def __get_websocket_connection(self) -> socketio.AsyncClient:
        await self.__ws_client.connect(f"ws://{self.__host}:{self.__ws_port}/")
        self.__ws_client.on(
            "entityCreated", self.__handle_create_entity_message)
        self.__ws_client.on(
            "entityUpdated", self.__handle_update_entity_message)
        self.__ws_client.on(
            "entityDeleted", self.__handle_delete_entity_message)

    async def __authenticate_websocket(self):
        await self.__ws_client.emit("learnerConnection", {
            "token": self.__learner_token,
            "learnerId": self.__learner_id
        }, callback=self.__handle_learner_connection_ack)

    async def __handle_create_entity_message(self, data):
        await self.__crudMessagesHandler.create_event_handler(data)

    def __handle_update_entity_message(self, data):
        self.__crudMessagesHandler.update_event_handler(data)

    def __handle_delete_entity_message(self, data):
        self.__crudMessagesHandler.delete_event_handler(data)

    async def __handle_learner_connection_ack(self, data):
        for tD in data["trainData"]:
            await self.__repositories["TrainData"].add(tD["id"], tD)
        for t in data["targets"]:
            await self.__repositories["Target"].add(t["id"], t)
        for a in data["articles"]:
            await self.__repositories["Article"].add(a["id"], a)
        counts = {key: len(self.__repositories[key].getall())
                  for key in self.__repositories}
        print(f"Authenticated client successfully. Counts: {counts}")

    async def start(self):
        await self.__get_websocket_connection()
        await self.__authenticate_websocket()
        await self.__ws_client.wait()
