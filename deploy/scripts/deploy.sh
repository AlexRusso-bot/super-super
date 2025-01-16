#!/bin/bash

while getopts ":c:p:e:" flag
do
    # shellcheck disable=SC2220
    case "${flag}" in
        c) commonChart=${OPTARG};;
        p) project=${OPTARG};;
        e) env=${OPTARG};;
    esac
done

echo $commonChart $project $env

export HELM_CACHE_HOME=.cache/helm
export HELM_CONFIG_HOME=.config/helm
export HELM_DATA_HOME=.local/share/helm

namespace=$project-$env

echo Start deploy "$commonChart" to "$env" environment with namespace "$namespace"

cd helm/$commonChart

helm template --debug $commonChart ./ -f values.yaml -f "$env"/values.yaml

helm upgrade --debug --timeout 2m --install $commonChart ./ --atomic --namespace="$namespace" -f values.yaml -f "$env"/values.yaml