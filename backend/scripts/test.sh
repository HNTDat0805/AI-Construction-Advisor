#!/usr/bin/env bash

set -e
set -x

APP_ENV=development coverage run -m pytest tests/
coverage report
coverage html --title "${@-coverage}"
