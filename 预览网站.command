#!/bin/zsh
cd -- "${0:A:h}"
print '仅在本机预览，不会公开。浏览器打开 http://127.0.0.1:8027/'
print '关闭此终端或按 Ctrl+C 可停止预览。'
exec /opt/homebrew/bin/node preview.mjs
