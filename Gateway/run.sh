#!/bin/bash

sudo service postgresql start
# Ensure latest version
npm install
# Run tests and then run server
npm run test && npx ts-node .
