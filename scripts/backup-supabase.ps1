$ErrorActionPreference = 'Stop'
$ProjectRef = $env:SUPABASE_PROJECT_REF
if ([string]::IsNullOrWhiteSpace($ProjectRef)) {
  throw 'SUPABASE_PROJECT_REF is required. Set it to the target project reference ID.'
}
if (-not (Get-Command supabase -ErrorAction SilentlyContinue)) {
  throw "Supabase CLI is required. Install it and run 'supabase login' first."
}

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$BackupDir = if ($env:BACKUP_DIR) { $env:BACKUP_DIR } else { Join-Path $Root '.backups' }
New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null
$Stamp = (Get-Date).ToUniversalTime().ToString('yyyyMMddTHHmmssZ')
$Work = Join-Path $BackupDir ('.fkh-backup-' + $Stamp)
New-Item -ItemType Directory -Force -Path $Work | Out-Null
$Schema = Join-Path $Work 'schema.sql'
$Data = Join-Path $Work 'public-data.sql'
$Archive = Join-Path $BackupDir ("functivo-supabase-$Stamp.zip")

try {
  Write-Host 'Dumping user-managed schema (Supabase-managed auth/storage schemas are excluded by the CLI)...'
  & supabase db dump "--remote=$ProjectRef" --file $Schema
  if ($LASTEXITCODE -ne 0) { throw 'Supabase schema dump failed.' }
  Write-Host 'Dumping public-schema data...'
  & supabase db dump "--remote=$ProjectRef" --schema=public --data-only --file $Data
  if ($LASTEXITCODE -ne 0) { throw 'Supabase data dump failed.' }
  Compress-Archive -Path (Join-Path $Work '*') -DestinationPath $Archive -CompressionLevel Optimal
  $Digest = (Get-FileHash -Algorithm SHA256 -LiteralPath $Archive).Hash.ToLowerInvariant()
  Set-Content -LiteralPath ($Archive + ".sha256") -Value ($Digest + "  " + [System.IO.Path]::GetFileName($Archive)) -Encoding ascii
  Write-Host "Backup created: $Archive"
  Write-Host ("SHA-256: " + $Archive + ".sha256")
  Write-Warning 'Protect this file as sensitive data. Encrypt it before moving it off this machine.'
  Write-Warning 'This logical dump does not replace Supabase-managed backups and does not include Storage objects.'
}
finally {
  if (Test-Path $Work) { Remove-Item -Recurse -Force $Work }
}
