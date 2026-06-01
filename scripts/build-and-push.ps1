param(
  [Parameter(Mandatory=$true)] [string] $Registry,
  [Parameter(Mandatory=$true)] [string] $Tag
)

$services = @(
  "auth-service",
  "problem-service",
  "submission-service",
  "contest-service",
  "api-gateway"
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
cd $root

foreach ($s in $services) {
  Write-Host "Building $s..."
  $servicePath = Join-Path -Path "backend" -ChildPath $s
  Push-Location $servicePath
  mvn clean package -DskipTests
  Pop-Location

  $imageName = "$Registry/$s:$Tag"
  Write-Host "Building image $imageName"
  docker build -t $imageName $servicePath
  Write-Host "Pushing image $imageName"
  docker push $imageName
}

Write-Host "All images built and pushed."