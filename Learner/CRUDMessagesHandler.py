from Repository import Repository


class CRUDMessagesHandler:
	def __init__(self, repositories: dict[str, Repository]) -> None:
		self.__repositories = repositories

	def __check_message(self, message):
		if "entityName" not in message:
			raise ValueError("Missing property: entityName")
		if "payload" not in message:
			raise ValueError("Missing property: payload")
	
	def create_event_handler(self, message):
		self.__check_message(message)
		entity_name = message["entityName"]
		payload = message["payload"]
		self.__repositories[entity_name].add(payload["id"], payload["data"])
	
	def delete_event_handler(self, message):
		self.__check_message(message)
		entity_name = message["entityName"]
		payload = message["payload"]
		self.__repositories[entity_name].remove(payload["id"])
	
	def update_event_handler(self, message):
		self.__check_message(message)
		entity_name = message["entityName"]
		payload = message["payload"]
		self.__repositories[entity_name].update(payload["id"], payload["data"])
