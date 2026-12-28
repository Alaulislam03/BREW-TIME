$ErrorActionPreference = "Stop"
$Project = "C:\Users\lenovo\OneDrive\Documents\Brew_Time"
$IP = "172.0.170.144"

$Stopped = @()
$Skipped = @()

$Ports = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue |
    Where-Object {
        $_.LocalPort -in @(3000,8000) -and
        $_.LocalAddress -eq $IP
    } |
    Select-Object -ExpandProperty OwningProcess -Unique

foreach ($ProcessId in $Ports) {
    $Process = Get-CimInstance Win32_Process `
        -Filter "ProcessId = $ProcessId" `
        -ErrorAction SilentlyContinue

    if (-not $Process) { continue }

    $Command = [string]$Process.CommandLine
    $Name = [string]$Process.Name

    $IsBackend = (
        $Command -match 'backend\.main:app' -and
        $Command -match 'uvicorn'
    )

    $IsFrontend = (
        $Name -match '^node\.exe$' -and
        $Command -match 'next'
    )

    if ($IsBackend -or $IsFrontend) {
        Stop-Process -Id $ProcessId -Force -ErrorAction Stop
        $Stopped += "$Name (PID $ProcessId)"
    } else {
        $Skipped += "$Name (PID $ProcessId) - tidak dikenali sebagai BREW TIME"
    }
}

Add-Type -AssemblyName PresentationFramework

$Message = if ($Stopped.Count -gt 0) {
    "Server BREW TIME berhasil dihentikan:`n`n" +
    ($Stopped -join "`n")
} else {
    "Tidak ditemukan proses BREW TIME yang perlu dihentikan."
}

if ($Skipped.Count -gt 0) {
    $Message += "`n`nProses yang tidak dihentikan:`n" + ($Skipped -join "`n")
}

[System.Windows.MessageBox]::Show(
    $Message,
    "BREW TIME - Server Stop",
    "OK",
    "Information"
) | Out-Null
