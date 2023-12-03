from typing import Any
import yaml


class ConfigManager():
	def __init__(self, config_path) -> None:
		self.__configs = self.__read_config(config_path)
		
	
	def __read_config(self, path: str) -> Any:
		with open(path, "r") as file:
			return yaml.safe_load(file)
	
	def __getitem__(self, key):
		if key not in self.__configs:
			raise KeyError()
		return self.__configs[key]

