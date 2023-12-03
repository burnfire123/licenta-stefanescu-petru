from asyncio import Condition
from repository.Repository import Repository

class LowerBoundRepository(Repository):
	"""
	A Repository that has a Condition variable that notifies when a threshold number of elements is reached
	"""
	def __init__(self) -> None:
		super().__init__()
		self.__condition: Condition = Condition()
		self.threshold = 50
	
	@property
	def condition_predicate(self):
		return self.count >= self.threshold

	@property
	def condition(self) -> Condition:
		return self.__condition
	
	async def wait_for_threshold(self):
		await self.condition.wait_for(lambda: self.condition_predicate)
	
	async def add(self, id, elem):
		result = await super().add(id, elem)
		if self.count > self.threshold:
			async with self.condition:
				self.condition.notify()
		return result
