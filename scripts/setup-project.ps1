# ============================================
# Playwright MCP Demo
# Project Structure Setup
# ============================================

$ErrorActionPreference = "Stop"

# Determine project root automatically
$ProjectRoot = Split-Path -Parent $PSScriptRoot

Write-Host ""
Write-Host "============================================"
Write-Host " PLAYWRIGHT PROJECT STRUCTURE SETUP"
Write-Host "============================================"
Write-Host ""

Write-Host "Project root: $ProjectRoot"
Write-Host ""

# --------------------------------------------
# 1. Directories
# --------------------------------------------

$Directories = @(
    ".github/workflows",

    ".claude/agents",
    ".claude/commands",
    ".claude/skills",

    "config",

    "docs",

    "scripts",

    "src",

    "tests/api",
    "tests/pages",
    "tests/fixtures",
    "tests/utils"
)

Write-Host "Creating project directories..."
Write-Host ""

foreach ($Directory in $Directories) {

    $FullPath = Join-Path $ProjectRoot $Directory

    if (-not (Test-Path $FullPath)) {

        New-Item -ItemType Directory -Path $FullPath -Force |
            Out-Null

        Write-Host "[CREATED] $Directory"
    }
    else {

        Write-Host "[EXISTS]  $Directory"
    }
}

# --------------------------------------------
# 2. Documentation placeholders
# --------------------------------------------

$DocumentationFiles = @(
    "docs/requirements.md",
    "docs/exploration-report.md",
    "docs/risk-analysis.md",
    "docs/checklist.md",
    "docs/test-cases.md",
    "docs/defects.md"
)

Write-Host ""
Write-Host "Creating documentation placeholders..."
Write-Host ""

foreach ($File in $DocumentationFiles) {

    $FullPath = Join-Path $ProjectRoot $File

    if (-not (Test-Path $FullPath)) {

        New-Item -ItemType File -Path $FullPath |
            Out-Null

        Write-Host "[CREATED] $File"
    }
    else {

        Write-Host "[EXISTS]  $File"
    }
}

# --------------------------------------------
# 3. Git placeholders for empty directories
# --------------------------------------------

$GitKeepDirectories = @(
    ".claude/agents",
    ".claude/commands",
    ".claude/skills",
    "config",
    "tests/api",
    "tests/pages",
    "tests/fixtures",
    "tests/utils"
)

Write-Host ""
Write-Host "Creating .gitkeep files..."
Write-Host ""

foreach ($Directory in $GitKeepDirectories) {

    $FullPath = Join-Path $ProjectRoot $Directory
    $GitKeepPath = Join-Path $FullPath ".gitkeep"

    $ExistingFiles = Get-ChildItem -Path $FullPath -Force -File

    if ($ExistingFiles.Count -eq 0) {

        New-Item -ItemType File -Path $GitKeepPath |
            Out-Null

        Write-Host "[CREATED] $Directory/.gitkeep"
    }
    elseif (-not (Test-Path $GitKeepPath)) {

        Write-Host "[SKIPPED] $Directory (already contains files)"
    }
    else {

        Write-Host "[EXISTS]  $Directory/.gitkeep"
    }
}

# --------------------------------------------
# 4. GitHub Actions workflow placeholder
# --------------------------------------------

$WorkflowFile = Join-Path $ProjectRoot ".github/workflows/playwright.yml"

if (-not (Test-Path $WorkflowFile)) {

    New-Item -ItemType File -Path $WorkflowFile |
        Out-Null

    Write-Host ""
    Write-Host "[CREATED] .github/workflows/playwright.yml"
}
else {

    Write-Host ""
    Write-Host "[EXISTS]  .github/workflows/playwright.yml"
}

# --------------------------------------------
# 5. Final result
# --------------------------------------------

Write-Host ""
Write-Host "============================================"
Write-Host " PROJECT STRUCTURE SETUP COMPLETED"
Write-Host "============================================"
Write-Host ""

Write-Host "Existing project files were preserved."
Write-Host "No existing configuration was overwritten."
Write-Host ""

Write-Host "Next steps:"
Write-Host "1. Configure GitHub Actions."
Write-Host "2. Add project instructions in AGENTS.md."
Write-Host "3. Research the Todo application."
Write-Host "4. Prepare QA documentation."
Write-Host "5. Implement Playwright tests."
Write-Host ""