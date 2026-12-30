# The FelixisAPI Windows installer lives at https://felixisapi.co/install.ps1
# This shim keeps old `iwr ... github.io ... | iex` one-liners working.
$ErrorActionPreference = 'Stop'
Invoke-Expression (Invoke-RestMethod -UseBasicParsing https://felixisapi.co/install.ps1)
