<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-soan-thong-bao-chi-thi-quy-che.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-soan-thong-bao-chi-thi-quy-che'
)

$ErrorActionPreference = 'Stop'
$SkillId = '503'
$SkillSlug = 'vn-soan-thong-bao-chi-thi-quy-che'
$RepoUrl = 'https://github.com/vbc-official/vn-soan-thong-bao-chi-thi-quy-che.git'

$RequiredInputs = @(
    @{ Field = 'Tên Quy chế/Quy định'; Detail = 'Tên đầy đủ của quy chế hoặc thông báo cần ban hành.' },
    @{ Field = 'Thẩm quyền ký'; Detail = 'Chức danh người ký Quyết định (Giám đốc/Tổng Giám đốc/Chủ tịch).' },
    @{ Field = 'Cấu trúc nội dung'; Detail = 'Các chương/điều khoản chính, đối tượng áp dụng và ngày hiệu lực.' }
)
$Checklist = @(
    'Quyết định ban hành + Quy chế/Quy định kèm theo chuẩn NĐ 30/2020',
    'Bố cục Điều/Khoản/Điểm thống nhất và sẵn sàng đóng dấu giáp lai'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Thông báo, Quy chế, Quy định Ban hành Kèm Quyết định Chuẩn Nghị định 30/2020/NĐ-CP'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
