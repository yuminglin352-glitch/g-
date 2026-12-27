#!/bin/bash
cd "$(dirname "$0")" || exit 1
/usr/bin/python3 service.py start && /usr/bin/open "http://127.0.0.1:8775/"
