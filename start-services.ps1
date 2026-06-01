# Helper to run Spring Boot services locally (requires Maven and Java)
$services = @(
  "backend\auth-service",
  "backend\problem-service",
  "backend\submission-service",
  "backend\contest-service",
  "backend\api-gateway"
)

foreach ($s in $services) {
  $path = Join-Path $PSScriptRoot $s
  Write-Host "Starting $s in new window..."
  Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$path'; mvn spring-boot:run" -WindowStyle Normal
  Start-Sleep -Milliseconds 500
}

Write-Host "Started services (check individual windows for logs)."