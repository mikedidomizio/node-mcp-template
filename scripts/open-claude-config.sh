#!/bin/bash

CONFIG_PATH="$HOME/Library/Application Support/Claude/claude_desktop_config.json"

# Create the file if it doesn't exist
if [ ! -f "$CONFIG_PATH" ]; then
  mkdir -p "$(dirname "$CONFIG_PATH")"
  echo "{}" > "$CONFIG_PATH"
  echo "Created config file at: $CONFIG_PATH"
fi

open "$CONFIG_PATH"

