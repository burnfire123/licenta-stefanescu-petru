#!/bin/bash

# Ensure latest version
npm install
# Run tests and then run server
npm run test && npx ts-node .
