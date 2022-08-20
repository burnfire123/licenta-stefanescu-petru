#!/bin/bash

CRAWLER_MODE=$1
if [ "$CRAWLER_MODE" = "PROGRAMATIC" ]
then
	echo Programatic crawler
	node --experimental-json-modules index_programatic.js
elif [ "$CRAWLER_MODE" = "VISUAL" ]
then
	echo Visual crawler
	npx cypress run --spec cypress/e2e/VisualCrawler.cy.js --headed --no-exit -b chrome
else
	echo Invalid crawler mode
	exit 2
fi
