param(
  [Parameter(Mandatory=$true)][string]$Executable,
  [Parameter(Mandatory=$true)][string]$ExpectedTitle
)
$ErrorActionPreference = 'Stop'
$exe = (Resolve-Path -LiteralPath $Executable).Path
$dir = Split-Path -Parent $exe
$exeName = [IO.Path]::GetFileName($exe)
# PyInstaller one-file applications can create a child process with the same executable path.
$name = [IO.Path]::GetFileNameWithoutExtension($exeName)
function PreviewProcesses {
  @(Get-Process -Name $name -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe })
}
if (@(PreviewProcesses).Count -ne 0) { throw 'Unexpected pre-existing preview process' }
$launcher = Start-Process -FilePath $exe -WorkingDirectory $dir -PassThru
try {
  $deadline = [DateTime]::UtcNow.AddSeconds(90)
  $window = $null
  do {
    $window = PreviewProcesses | Where-Object {
      $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -eq $ExpectedTitle -and $_.Responding
    } | Select-Object -First 1
    if ($null -ne $window) { break }
    $launcher.Refresh()
    if ($launcher.HasExited -and @(PreviewProcesses).Count -eq 0) {
      throw "Preview exited before its window was ready (exit code $($launcher.ExitCode))"
    }
    Start-Sleep -Seconds 1
  } while ([DateTime]::UtcNow -lt $deadline)
  if ($null -eq $window) { throw 'No responsive preview window with the expected title appeared' }
  Start-Sleep -Seconds 5
  $window.Refresh()
  if ($window.HasExited -or !$window.Responding -or $window.MainWindowTitle -ne $ExpectedTitle) {
    throw 'Preview window did not remain responsive'
  }
  Write-Host "Responsive window: $($window.MainWindowTitle)"
  if (!$window.CloseMainWindow()) { throw 'Could not request window close' }
  if (!$window.WaitForExit(45000)) { throw 'Preview did not close within 45 seconds' }
  if ($null -ne $window.ExitCode -and $window.ExitCode -ne 0) { throw "Preview closed with exit code $($window.ExitCode)" }
  # Get-Process may not retain a child exit code; the one-file launcher forwards the app exit code.
  if (!$launcher.WaitForExit(45000)) { throw 'One-file launcher did not exit' }
  if ($null -eq $launcher.ExitCode -or $launcher.ExitCode -ne 0) { throw "Launcher did not report a successful exit code: $($launcher.ExitCode)" }
} finally {
  PreviewProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
}
Write-Host 'Packaged candidate launch and clean exit verified.'
