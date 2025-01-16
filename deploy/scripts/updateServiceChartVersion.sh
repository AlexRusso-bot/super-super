#!/bin/bash

newVersion=$1

for f in `find * -type f -name Chart.yaml`; do
  sed -i'' "s/version: .*/version: $newVersion/g" "$f"
  sed -i'' "s/appVersion: .*/appVersion: \"$newVersion\"/g" "$f"
done