import { OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from "@nestjs/websockets";

export interface ILearnerGateway extends OnGatewayInit,
	OnGatewayConnection,
	OnGatewayDisconnect,
	OnModuleDestroy,
	OnModuleInit {

}