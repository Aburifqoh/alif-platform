# Creates the ALIF Cloudflare R2 bucket for gallery images and enables the public r2.dev URL.
# Prerequisite: open https://dash.cloudflare.com/?to=/:account/r2 once and click Enable R2
# while logged in as Mustaphaluqman254@gmail.com (ALIF account).

$ErrorActionPreference = "Stop"
Set-Location "$PSScriptRoot\..\apps\web"

Write-Host "Creating bucket alif-media..."
pnpm exec wrangler r2 bucket create alif-media

Write-Host "Enabling public r2.dev URL..."
pnpm exec wrangler r2 bucket dev-url enable alif-media --force

Write-Host "Bucket info:"
pnpm exec wrangler r2 bucket info alif-media
pnpm exec wrangler r2 bucket dev-url get alif-media

Write-Host ""
Write-Host "Next: create R2 API tokens in the dashboard:"
Write-Host "  R2 → Overview → Manage R2 API Tokens → Create API token"
Write-Host "  Permission: Object Read & Write on alif-media"
Write-Host "Then paste into apps/admin/.env.local and apps/web/.env.local:"
Write-Host "  CLOUDFLARE_R2_ACCESS_KEY_ID=..."
Write-Host "  CLOUDFLARE_R2_SECRET_ACCESS_KEY=..."
Write-Host "  CLOUDFLARE_R2_PUBLIC_URL=https://pub-....r2.dev"
Write-Host "  NEXT_PUBLIC_R2_DOMAIN=https://pub-....r2.dev"
