class Repository:
	def __init__(self) -> None:
		self.__data = dict()

	def add(self, id, elem):
		self.__data[id] = elem
	
	def remove(self, id):
		self.__data.pop(id)

	def update(self, id, elem):
		self.__data[id] = elem
	
	def getall(self):
		return self.__data
