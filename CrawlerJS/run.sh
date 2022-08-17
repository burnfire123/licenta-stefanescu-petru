#!/bin/bash

GATEWAY_ADDRESS="http://localhost:8080"

node --experimental-json-modules index.js $1 $2 $3 $GATEWAY_ADDRESS