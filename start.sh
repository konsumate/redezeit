#!/bin/bash

PATH=/home/meteor/.meteor:$PATH

if [[ "$AUTOUPDATE" == 1 ]]; then
    meteor update
fi

meteor run --port 0.0.0.0:3000
