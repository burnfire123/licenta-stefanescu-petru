class Repository:
	def __init__(self) -> None:
		self.__data = dict()

	def add(self, elem):
		self.__data[elem["_id"]] = elem
	
	def remove(self, elem):
		self.__data.pop(elem["_id"])
	
	def getall(self):
		return self.__data
