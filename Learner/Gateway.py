from typing import List
import requests
import json
from websockets.sync.client import connect, ClientConnection

from Repository import Repository


class Gateway:
	def __init__(self, learner_id, learner_token, host, ws_port, http_port, repositories) -> None:
		self.__learner_id = learner_id
		self.__learner_token = learner_token
		self.__host = host
		self.__ws_port = ws_port
		self.__http_port = http_port
		self.__configs: List = self.__acquire_gateway_data()
		self.__socket = None
		self.__repositories: dict[str, Repository] = repositories
	
	def __acquire_gateway_data(self):
		gateway_request = requests.get(f"http://{self.__host}:{self.__http_port}/learner/{self.__learner_id}", headers={
			"Authorization": f"Bearer {self.__learner_token}"
		})
		learner_db_data = gateway_request.json()
		return learner_db_data["configs"]
	
	def __get_websocket_connection(self):
		return connect(f"ws://{self.__host}:{self.__ws_port}/")
	
	def authenticate_websocket(self, socket: ClientConnection):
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
		print(list(map(lambda x: list(x.getall().values()), self.__repositories.values())))
	
	def start(self):
		with self.__get_websocket_connection() as socket:
			print(socket.recv())
			self.authenticate_websocket(socket)
	


