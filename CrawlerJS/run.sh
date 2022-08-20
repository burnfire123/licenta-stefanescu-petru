#!/bin/bash

GATEWAY_ADDRESS="http://localhost:8080"

CRAWLER_MODE=$3
if [ "$CRAWLER_MODE" = "PROGRAMATIC" ]
then
	echo Programatic crawler
	node --experimental-json-modules index_programatic.js $1 $2 $GATEWAY_ADDRESS
elif [ "$CRAWLER_MODE" = "VISUAL" ]
then
	echo Visual crawler
	npx cypress run --spec cypress/e2e/VisualCrawler.cy.js --headed -b chrome
else
	echo Invalid crawler mode
	exit 2
fi
