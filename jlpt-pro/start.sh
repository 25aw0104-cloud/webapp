#!/bin/bash
ulimit -n 65536
cd "$(dirname "$0")"
EXPO_NO_TELEMETRY=1 node node_modules/expo/bin/cli start --web
