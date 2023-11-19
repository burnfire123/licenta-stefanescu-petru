from repository.Repository import Repository


class CRUDMessagesHandler:
	def __init__(self, repositories: dict[str, Repository]) -> None:
		self.__repositories = repositories
		self.__excepted_entities = { "Learner" }

	def __check_message(self, message):
		if "entityName" not in message:
			raise ValueError("Missing property: entityName")
		if "payload" not in message:
			raise ValueError("Missing property: payload")
	
	def __acquire_message_data(self, message):
		return message["entityName"], message["payload"]
	
	async def create_event_handler(self, message):
		self.__check_message(message)
		entity_name, payload = self.__acquire_message_data(message)
		if entity_name in self.__excepted_entities:
			return
		await self.__repositories[entity_name].add(payload["id"], payload["data"])
		print(f"Created {entity_name}. New count: {len(self.__repositories[entity_name].getall())}")
	
	def delete_event_handler(self, message):
		self.__check_message(message)
		entity_name, payload = self.__acquire_message_data(message)
		if entity_name in self.__excepted_entities:
			return
		self.__repositories[entity_name].remove(payload["id"])
		print(f"Deleted {entity_name}. New count: {len(self.__repositories[entity_name].getall())}")
	
	def update_event_handler(self, message):
		self.__check_message(message)
		entity_name, payload = self.__acquire_message_data(message)
		if entity_name in self.__excepted_entities:
			return
		self.__repositories[entity_name].update(payload["id"], payload["data"])
		print(f"Updated {entity_name}. New count: {len(self.__repositories[entity_name].getall())}")
