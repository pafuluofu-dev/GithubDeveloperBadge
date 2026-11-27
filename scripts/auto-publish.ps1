$ErrorActionPreference = 'Stop'

$repositoryRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $repositoryRoot

$remote = & git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace(($remote -join ''))) {
	throw 'No GitHub origin is configured. Add the GitHub remote before starting auto-publish.'
}

$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $repositoryRoot
$watcher.Filter = '*'
$watcher.IncludeSubdirectories = $true
$watcher.NotifyFilter = [System.IO.NotifyFilters]'FileName, DirectoryName, LastWrite, Size'
$watcher.EnableRaisingEvents = $true

$status = & git status --porcelain --untracked-files=all
if ($LASTEXITCODE -ne 0) {
	throw 'Could not read Git status.'
}

$lastChange = if ([string]::IsNullOrWhiteSpace(($status -join "`n"))) { $null } else { Get-Date }
Write-Host 'Watching for saved changes. Changes are pushed after five minutes of inactivity.'

while ($true) {
	$change = $watcher.WaitForChanged([System.IO.WatcherChangeTypes]::All, 1000)
	if (-not $change.TimedOut -and
		$change.Name -notmatch '(^|[\\/])(\.git|node_modules|dist|build)([\\/]|$)' -and
		$change.Name -notmatch '(^|[\\/])\.env($|\.)') {
		$lastChange = Get-Date
	}

	if ($null -ne $lastChange -and ((Get-Date) - $lastChange).TotalMinutes -ge 5) {
		$status = & git status --porcelain --untracked-files=all
		if ($LASTEXITCODE -ne 0) {
			throw 'Could not read Git status.'
		}

		if (-not [string]::IsNullOrWhiteSpace(($status -join "`n"))) {
			& git add --all
			if ($LASTEXITCODE -ne 0) {
				throw 'Could not stage project changes.'
			}

			& git diff --cached --quiet
			if ($LASTEXITCODE -eq 1) {
				$timestamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
				& git commit -m "Auto-publish: $timestamp"
				if ($LASTEXITCODE -ne 0) {
					throw 'Automatic commit failed.'
				}

				& git push origin HEAD
				if ($LASTEXITCODE -ne 0) {
					throw 'Automatic push failed. Resolve the Git error and restart auto-publish.'
				}

				Write-Host "Published changes at $timestamp."
			}
			elseif ($LASTEXITCODE -ne 0) {
				throw 'Could not check staged changes.'
			}
		}

		$lastChange = $null
	}
}
