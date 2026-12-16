[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$InstallerDirectory,
    [Parameter(Mandatory = $true)][string]$ChecksumFile
)
$ErrorActionPreference = 'Stop'
$lines = @(Get-Content -LiteralPath $ChecksumFile | Where-Object { $_.Trim() })
if ($lines.Count -ne 1) { throw 'Expected exactly one Windows installer checksum.' }
if ($lines[0] -notmatch '^([a-fA-F0-9]{64}) [ *](VoiceStudio-[a-zA-Z0-9._-]+-win-x64\.exe)$') {
    throw 'Invalid checksum manifest or installer filename.'
}
$expected = $Matches[1]
$name = $Matches[2]
$file = Join-Path -Path $InstallerDirectory -ChildPath $name
if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw 'Installer not found.' }
$actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
if ($actual -ne $expected) { throw 'SHA256 mismatch. Do not run this installer.' }
Write-Output "SHA256 verified: $name"
Write-Output 'Integrity only; this is not a digital signature or approval to install.'
