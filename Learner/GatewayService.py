import queue
import threading
import requests
import json
from websockets.sync.client import connect, ClientConnection
from timeit import default_timer as timer

from Repository import Repository


class GatewayService:
	def __init__(self, learner_id, learner_token, host, ws_port, http_port, repositories) -> None:
		self.__learner_id = learner_id
		self.__learner_token = learner_token
		self.__host = host
		self.__ws_port = ws_port
		self.__http_port = http_port
		self.__configs: list = self.__acquire_gateway_data()
		self.__repositories: dict[str, Repository] = repositories
		self.__messages_queue: queue.SimpleQueue = queue.SimpleQueue()
	
	def __acquire_gateway_data(self):
		gateway_request = requests.get(f"http://{self.__host}:{self.__http_port}/learner/{self.__learner_id}", headers={
			"Authorization": f"Bearer {self.__learner_token}"
		})
		if gateway_request.status_code == 403:
			raise Exception("Learner is unauthorized")
		learner_db_data = gateway_request.json()
		configs = learner_db_data["configs"]
		self.__validate_learner_configs(configs)
		return configs
	
	def __validate_learner_configs(self, configs):
		config_names = set()
		for config in configs:
			config_names.add(config["name"])
		required_configs = ["accepted_labels"]
		for rc in required_configs:
			if rc not in config_names:
				raise Exception(f"Missing required config: {rc}")
	
	def __get_websocket_connection(self) -> ClientConnection:
		return connect(f"ws://{self.__host}:{self.__ws_port}/")
	
	def __authenticate_websocket(self, socket: ClientConnection):
		socket.recv()
		socket.send(json.dumps({
			"event": "learnerConnection",
			"data": {
				"token": self.__learner_token,
				"learnerId": self.__learner_id
			}
		}))
		initial_data = json.loads(socket.recv())
		for tD in initial_data["trainData"]:
			self.__repositories["trainData"].add(tD)
		for t in initial_data["targets"]:
			self.__repositories["target"].add(t)
	
	def __messages_receiver(self, socket: ClientConnection):
		while True:
			print("Waiting for message from gateway")
			print(socket.recv())
	
	def __messages_sender(self, socket: ClientConnection):
		while True:
			message_to_send = self.__messages_queue.get()
			print(f"Sending message: {message_to_send}")
			socket.send(message_to_send)
	
	def send_message(self, message: str):
		self.__messages_queue.put(message)
	
	def start(self):
		with self.__get_websocket_connection() as socket:
			first_timer = timer()
			self.__authenticate_websocket(socket)
			print(f"Authenticated client successfully. It took {timer()-first_timer} seconds.")
			receiver_thread = threading.Thread(target=self.__messages_receiver, args=(socket,))
			sender_thread = threading.Thread(target=self.__messages_sender, args=(socket,))
			receiver_thread.start()
			sender_thread.start()
			receiver_thread.join()
			sender_thread.join()
	


