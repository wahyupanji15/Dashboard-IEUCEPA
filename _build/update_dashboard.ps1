# Membuat ulang IEU_CEPA_Dashboard.html dari Excel di folder Dashboard\sumber.
# Butuh Node.js (https://nodejs.org). Tidak butuh Excel; file .xlsx dibaca langsung.
# Cara pakai:
#   powershell -ExecutionPolicy Bypass -File update_dashboard.ps1            (pakai data Eurostat yang tersimpan)
#   powershell -ExecutionPolicy Bypass -File update_dashboard.ps1 -Eurostat  (unduh ulang data Eurostat dulu)
# Kalau folder Dashboard masih berada di dalam FULL TEXT IEU CEPA, Excel terbaru dari folder itu
# otomatis disalin ke Dashboard\sumber dulu, dan daftar PDF di data\docs.json ikut diperbarui.
param([switch]$Eurostat)
$ErrorActionPreference = 'Stop'
$kit  = $PSScriptRoot                         # ...\Dashboard\_build
$dash = Split-Path $kit -Parent               # ...\Dashboard
$src  = Join-Path $dash 'sumber'
$full = Split-Path $dash -Parent              # ...\FULL TEXT IEU CEPA (kalau ada)
$xlsx = 'EU_Tariff_Schedule_Chapter_2_Appendix_2-A-1.xlsx', 'ID_Tariff_Schedule_Chapter_2_Appendix_2-A-2.xlsx', 'Annex 3-B - Product-Specific Rules of Origin (EU-Indonesia CEPA).xlsx'
$args2 = @()
if (Test-Path (Join-Path $full $xlsx[0])) {
  New-Item -ItemType Directory -Force $src | Out-Null
  foreach ($f in $xlsx) { if (Test-Path (Join-Path $full $f)) { Copy-Item (Join-Path $full $f) $src -Force } }
  $args2 = @($full)
  Write-Host "Excel disalin dari: $full"
}
if ($Eurostat) {
  node (Join-Path $kit 'fetch_eurostat.js')
  if ($LASTEXITCODE -ne 0) { throw 'Unduh Eurostat gagal, lihat pesan di atas.' }
}
node (Join-Path $kit 'build.js') $src (Join-Path $kit 'template.html') (Join-Path $dash 'IEU_CEPA_Dashboard.html') @args2
if ($LASTEXITCODE -ne 0) { throw 'Build gagal, lihat pesan di atas.' }
Write-Host "Selesai: $(Join-Path $dash 'IEU_CEPA_Dashboard.html')"
