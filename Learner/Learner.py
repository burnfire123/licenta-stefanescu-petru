import asyncio
import itertools
from typing import Any, Type
from GatewayService import GatewayService
from repository.Repository import Repository
from keras.preprocessing.text import Tokenizer
from keras.preprocessing.sequence import pad_sequences
import numpy as np
import tensorflow as tf



class Learner:
    def __init__(self, repositories: dict[str, Type[Repository]], configs: dict[str, Any], gateway_service: GatewayService):
        self.__repositories = repositories
        self.__configs = configs
        self.__gateway_service = gateway_service
        self.__tokenizer = Tokenizer()
        self.__model = None

    def __acquire_data(self):
        accepted_labels = set(self.__configs["accepted_labels"])
        filter_by_label_stage = filter(lambda c: set(c["labels"]).intersection(accepted_labels) == accepted_labels, self.__repositories["TrainData"].getall().values())
        map_content_stage = map(lambda c: {
            "paragraph": c["paragraph"],
            "labels": { label_key: c["labels"][label_key] for label_key in c["labels"] if label_key in accepted_labels}
        }, filter_by_label_stage)
        last_stage = map_content_stage
        return accepted_labels, last_stage

    def __prepare_model(self, train_data_generator):
        train_data_generators = itertools.tee(train_data_generator)
        paragraphs = [content["paragraph"] for content in train_data_generators[0]]
        self.__tokenizer.fit_on_texts(paragraphs)
        sequences = self.__tokenizer.texts_to_sequences(paragraphs)
        X = pad_sequences(sequences)
        Y = np.array(list(map(lambda x: list(x["labels"].values()), train_data_generators[1])))
        return X, Y

    async def __train(self):
        _, train_data_generator = self.__acquire_data()
        X, Y = self.__prepare_model(train_data_generator)

    async def __run(self):
        print("Training")
        await self.__update_status("training")
        await self.__train()
        await asyncio.sleep(5)
        print("Training done")

    async def __update_status(self, status):
        await self.__gateway_service.send_update_learner_message(status)
    
    def __training_wait_condition(self) -> bool:
        return not self.__repositories["TrainData"].condition_predicate
    
    async def __before_training(self):
        await asyncio.sleep(1)
        if self.__training_wait_condition():
            required = self.__repositories["TrainData"].threshold
            current = self.__repositories["TrainData"].count
            print(f"Waiting for enough training data. {required=}, {current=}")
            await self.__update_status("waiting_train_data")
            async with self.__repositories["TrainData"].condition:
                await self.__repositories["TrainData"].wait_for_threshold()
            print("Gathered enough training data")
    
    async def start(self):
        while True:
            await self.__before_training()
            await self.__run()
            await self.__update_status("idle")
            await self.__gateway_service.send_update_learner_message("idle")
            await asyncio.sleep(1)
