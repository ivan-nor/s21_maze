SHELL := /bin/sh

INSTALL_PATH := ./install

all: clean build test

deps:
	npm ci

build: deps
	npm run build

build-desktop: build
	npm run build:desktop

test: deps
	npm run test

test_coverage: deps
	npm run test:coverage

lint: deps
	npm run lint

dev: deps
	npm run dev

preview: deps
	npm run preview

install: build-desktop
	mkdir -p $(INSTALL_PATH)
	cp -r dist/* $(INSTALL_PATH)/
	cp -r release/* $(INSTALL_PATH)/

uninstall:
	rm -rf $(INSTALL_PATH)

clean:
	rm -rf node_modules
	rm -rf dist
	rm -rf coverage
	rm -rf release
	rm -rf dist-electron


dvi:
	@printf "Documentation files:\n"
	@printf " - ../../README_RUS.md\n"
	@printf " - ../../README.md\n"

dist: build-desktop
	mkdir -p dist_archive
	cp -r dist/* dist_archive/
	cp -r release/* dist_archive/
	tar -czf maze-generator-$(shell date +%Y%m%d).tar.gz -C dist_archive .
	rm -rf dist_archive

tests: test

.PHONY: all install dev build build-desktop preview test test_coverage lint uninstall clean dvi dist tests deps