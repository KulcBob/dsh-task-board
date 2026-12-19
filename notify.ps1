param(
  [Parameter(Mandatory=$true)][string]$InputPath,
  [Parameter(Mandatory=$true)][string]$ResultPath,
  [int]$Slot = 0
)

# ASCII-only source: all user-facing copy arrives as UTF-8 JSON from DSH.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class DshToastDpi {
  [DllImport("user32.dll")] static extern bool SetProcessDpiAwarenessContext(IntPtr value);
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  public static bool Enable() {
    try { if (SetProcessDpiAwarenessContext(new IntPtr(-4))) return true; } catch { }
    try { return SetProcessDPIAware(); } catch { return false; }
  }
}
'@
[void][DshToastDpi]::Enable()
$dpiGraphics = [System.Drawing.Graphics]::FromHwnd([IntPtr]::Zero)
$script:dpiScale = [single]($dpiGraphics.DpiX / 96.0)
$dpiGraphics.Dispose()
Add-Type -ReferencedAssemblies @('System.Windows.Forms', 'System.Drawing') -TypeDefinition @'
using System.Windows.Forms;
public sealed class DshToastForm : Form {
  protected override bool ShowWithoutActivation { get { return true; } }
  protected override CreateParams CreateParams {
    get {
      var cp = base.CreateParams;
      cp.ExStyle |= 0x08000000;
      return cp;
    }
  }
}
'@
[System.Windows.Forms.Application]::EnableVisualStyles()
try { [System.Windows.Forms.Application]::SetCompatibleTextRenderingDefault($false) } catch { }
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)

$request = [System.IO.File]::ReadAllText($InputPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json

function Get-Value($Object, [string]$Name, $Default = $null) {
  if ($null -eq $Object) { return $Default }
  $property = $Object.PSObject.Properties[$Name]
  if ($null -eq $property -or $null -eq $property.Value) { return $Default }
  return $property.Value
}

function Write-Result($Result) {
  $json = $Result | ConvertTo-Json -Depth 12 -Compress
  [System.IO.File]::WriteAllText($ResultPath, $json, (New-Object System.Text.UTF8Encoding($false)))
  [Console]::Out.WriteLine($json)
  [Console]::Out.Flush()
}

$script:border = [System.Drawing.Color]::FromArgb(44, 44, 46)
$script:bg = [System.Drawing.Color]::FromArgb(35, 35, 36)
$script:box = [System.Drawing.Color]::FromArgb(21, 21, 23)
$script:fg = [System.Drawing.Color]::FromArgb(249, 250, 251)
$script:muted = [System.Drawing.Color]::FromArgb(207, 211, 214)
$script:accent = [System.Drawing.Color]::FromArgb(86, 134, 254)
$script:approve = [System.Drawing.Color]::FromArgb(249, 250, 251)
$script:approveFg = [System.Drawing.Color]::FromArgb(15, 17, 21)
$script:approveHover = [System.Drawing.Color]::FromArgb(235, 238, 242)
$script:reject = [System.Drawing.Color]::FromArgb(35, 35, 36)
$script:rejectBorder = [System.Drawing.Color]::FromArgb(67, 69, 74)
$script:neutral = [System.Drawing.Color]::FromArgb(44, 44, 46)
$script:neutralHover = [System.Drawing.Color]::FromArgb(53, 54, 56)
$script:selected = [System.Drawing.Color]::FromArgb(86, 134, 254)
$script:selectedHover = [System.Drawing.Color]::FromArgb(65, 118, 230)
$script:result = $null
$script:quickText = $null
$script:quickId = ''
$script:states = @()
$script:content = $null
$script:form = $null

$script:form = New-Object DshToastForm
$script:form.BackColor = $script:border
$script:form.Padding = New-Object System.Windows.Forms.Padding(1)
$script:form.ForeColor = $script:fg
$script:form.Width = 492
$script:form.Height = 380
$script:form.StartPosition = [System.Windows.Forms.FormStartPosition]::Manual
$script:form.FormBorderStyle = [System.Windows.Forms.FormBorderStyle]::None
$script:form.ShowInTaskbar = $false
$script:form.TopMost = $true
$script:form.KeyPreview = $true
$script:form.Text = 'DeepSeek Harness'

$script:root = New-Object System.Windows.Forms.TableLayoutPanel
$script:root.Dock = [System.Windows.Forms.DockStyle]::Fill
$script:root.ColumnCount = 1
$script:root.RowCount = 2
$script:root.BackColor = $script:bg
$script:root.Padding = New-Object System.Windows.Forms.Padding(18, 14, 18, 14)
[void]$script:root.RowStyles.Add((New-Object System.Windows.Forms.RowStyle([System.Windows.Forms.SizeType]::Percent, 100)))
[void]$script:root.RowStyles.Add((New-Object System.Windows.Forms.RowStyle([System.Windows.Forms.SizeType]::AutoSize)))

$script:content = New-Object System.Windows.Forms.FlowLayoutPanel
$script:content.Dock = [System.Windows.Forms.DockStyle]::Fill
$script:content.FlowDirection = [System.Windows.Forms.FlowDirection]::TopDown
$script:content.WrapContents = $false
$script:content.AutoScroll = $true
$script:content.BackColor = $script:bg
$script:content.Padding = New-Object System.Windows.Forms.Padding(0, 0, 4, 0)

$script:footer = New-Object System.Windows.Forms.FlowLayoutPanel
$script:footer.Dock = [System.Windows.Forms.DockStyle]::Fill
$script:footer.FlowDirection = [System.Windows.Forms.FlowDirection]::RightToLeft
$script:footer.WrapContents = $true
$script:footer.AutoSize = $true
$script:footer.BackColor = $script:bg
$script:footer.Padding = New-Object System.Windows.Forms.Padding(0, 10, 0, 0)

$script:root.Controls.Add($script:content, 0, 0)
$script:root.Controls.Add($script:footer, 0, 1)
$script:form.Controls.Add($script:root)

function New-TextLabel {
  param([string]$Text, [single]$Size = 9.5, [bool]$Bold = $false, $Color = $null, [int]$MaxWidth = 448)
  if ($null -eq $Color) { $Color = $script:fg }
  $label = New-Object System.Windows.Forms.Label
  $label.Text = $Text
  $label.AutoSize = $true
  $label.BackColor = $script:bg
  $label.ForeColor = $Color
  $style = if ($Bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
  $label.Font = New-Object System.Drawing.Font('Microsoft YaHei UI', $Size, $style)
  $label.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 6)
  $label.MaximumSize = New-Object System.Drawing.Size($MaxWidth, 0)
  return $label
}

function Add-Row {
  param($Control)
  $script:content.Controls.Add($Control)
  $script:content.SetFlowBreak($Control, $true)
}

function New-WrapText {
  param([string]$Text, [single]$Size = 10, [bool]$Bold = $false, $Color = $null)
  if ($null -eq $Color) { $Color = $script:fg }
  $label = New-TextLabel -Text $Text -Size $Size -Bold $Bold -Color $Color
  $label.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 9)
  return $label
}

function New-NoticeButton {
  param([string]$Text, [string]$Tone = 'neutral')
  $button = New-Object System.Windows.Forms.Button
  $button.Text = $Text
  $button.AutoSize = $true
  $button.AutoSizeMode = [System.Windows.Forms.AutoSizeMode]::GrowAndShrink
  $button.FlatStyle = [System.Windows.Forms.FlatStyle]::Flat
  $button.FlatAppearance.BorderSize = 0
  switch ($Tone) {
    'approve' {
      $button.BackColor = $script:approve
      $button.ForeColor = $script:approveFg
      $button.FlatAppearance.MouseOverBackColor = $script:approveHover
    }
    'reject' {
      $button.BackColor = $script:reject
      $button.ForeColor = $script:fg
      $button.FlatAppearance.BorderSize = 0
      $button.FlatAppearance.MouseOverBackColor = $script:neutral
      $button.Add_Paint({
        param($sender, $eventArgs)
        $graphics = $eventArgs.Graphics
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
        $radius = [Math]::Min([int](9 * $script:dpiScale), [Math]::Floor([Math]::Min($sender.Width, $sender.Height) / 2) - 1)
        if ($radius -le 0) { return }
        $inset = 1
        $diameter = $radius * 2
        $path = New-Object System.Drawing.Drawing2D.GraphicsPath
        $path.AddArc($inset, $inset, $diameter, $diameter, 180, 90)
        $path.AddArc($sender.Width - $inset - $diameter, $inset, $diameter, $diameter, 270, 90)
        $path.AddArc($sender.Width - $inset - $diameter, $sender.Height - $inset - $diameter, $diameter, $diameter, 0, 90)
        $path.AddArc($inset, $sender.Height - $inset - $diameter, $diameter, $diameter, 90, 90)
        $path.CloseFigure()
        $pen = New-Object System.Drawing.Pen($script:rejectBorder, 1.25)
        $graphics.DrawPath($pen, $path)
        $pen.Dispose()
        $path.Dispose()
      })
    }
    default {
      $button.BackColor = $script:neutral
      $button.ForeColor = $script:fg
      $button.FlatAppearance.MouseOverBackColor = $script:neutralHover
    }
  }
  $button.Font = New-Object System.Drawing.Font('Microsoft YaHei UI', 9.5, [System.Drawing.FontStyle]::Bold)
  $button.Padding = New-Object System.Windows.Forms.Padding(14, 8, 14, 8)
  $button.Margin = New-Object System.Windows.Forms.Padding(6, 4, 0, 4)
  $button.Cursor = [System.Windows.Forms.Cursors]::Hand
  return $button
}

function Set-ChoiceStyle {
  param($Option)
  if ($Option.selected) {
    $Option.button.Text = ([string][char]0x2713) + ' ' + [string]$Option.label
    $Option.button.BackColor = $script:selected
    $Option.button.ForeColor = [System.Drawing.Color]::White
    $Option.button.FlatAppearance.MouseOverBackColor = $script:selectedHover
  } else {
    $Option.button.Text = [string]$Option.label
    $Option.button.BackColor = $script:neutral
    $Option.button.ForeColor = $script:fg
    $Option.button.FlatAppearance.MouseOverBackColor = $script:neutralHover
  }
  $Option.button.Invalidate()
}

function Set-RoundedRegion {
  param($Control, [int]$Radius)
  if ($null -eq $Control -or $Control.Width -le 0 -or $Control.Height -le 0) { return }
  $r = [Math]::Min($Radius, [Math]::Floor([Math]::Min($Control.Width, $Control.Height) / 2))
  if ($r -le 0) { return }
  $diameter = $r * 2
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddArc(0, 0, $diameter, $diameter, 180, 90)
  $path.AddArc($Control.Width - $diameter, 0, $diameter, $diameter, 270, 90)
  $path.AddArc($Control.Width - $diameter, $Control.Height - $diameter, $diameter, $diameter, 0, 90)
  $path.AddArc(0, $Control.Height - $diameter, $diameter, $diameter, 90, 90)
  $path.CloseFigure()
  $Control.Region = New-Object System.Drawing.Region($path)
  $path.Dispose()
}

function Set-RoundedControlTree {
  param($Container)
  foreach ($control in $Container.Controls) {
    if ($control -is [System.Windows.Forms.Button]) {
      Set-RoundedRegion -Control $control -Radius ([int](9 * $script:dpiScale))
    } elseif ($control -is [System.Windows.Forms.TextBox]) {
      Set-RoundedRegion -Control $control -Radius ([int](8 * $script:dpiScale))
    }
    if ($control.HasChildren) { Set-RoundedControlTree -Container $control }
  }
}

function Set-DelegateResult {
  $script:result = @{ action = 'delegate' }
  if ($null -ne $script:form) { $script:form.Close() }
}

function Add-DelegateButton {
  $model = Get-Value $request 'delegateLabel' 'Open in DSH'
  $button = New-NoticeButton -Text $model -Tone 'neutral'
  $button.Add_Click({ param($sender, $eventArgs) Set-DelegateResult })
  [void]$script:footer.Controls.Add($button)
}

function Add-Header {
  $eyebrow = Get-Value $request 'eyebrow' 'DeepSeek Harness'
  $title = Get-Value $request 'title' ''
  $eyebrowLabel = New-TextLabel -Text $eyebrow -Size 8.5 -Bold $true -Color $script:accent
  Add-Row $eyebrowLabel
  $titleLabel = New-TextLabel -Text $title -Size 13 -Bold $true
  $titleLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 9)
  Add-Row $titleLabel
}

function Add-ApprovalModel {
  $subjectLabel = New-TextLabel -Text (Get-Value $request 'subjectLabel' 'Tool') -Size 8.5 -Color $script:muted
  $subjectLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 1)
  Add-Row $subjectLabel
  $subject = New-TextLabel -Text (Get-Value $request 'subject' '') -Size 10.5 -Bold $true
  $subject.Font = New-Object System.Drawing.Font('Consolas', 10.5, [System.Drawing.FontStyle]::Bold)
  $subject.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 9)
  Add-Row $subject
  $reasonLabel = New-TextLabel -Text (Get-Value $request 'reasonLabel' 'Reason') -Size 8.5 -Color $script:muted
  $reasonLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 3)
  Add-Row $reasonLabel
  $reasonBox = New-WrapText -Text (Get-Value $request 'reason' '') -Size 10
  Add-Row $reasonBox

  $allow = New-NoticeButton -Text (Get-Value $request 'allowLabel' 'Allow once') -Tone 'approve'
  $allow.Tag = 'allowed-once'
  $allow.Add_Click({
    param($sender, $eventArgs)
    $script:result = @{ action = 'answer'; outcome = [string]$sender.Tag }
    $script:form.Close()
  })
  [void]$script:footer.Controls.Add($allow)

  $reject = New-NoticeButton -Text (Get-Value $request 'rejectLabel' 'Reject') -Tone 'reject'
  $reject.Tag = 'rejected'
  $reject.Add_Click({
    param($sender, $eventArgs)
    $script:result = @{ action = 'answer'; outcome = [string]$sender.Tag }
    $script:form.Close()
  })
  [void]$script:footer.Controls.Add($reject)
  Add-DelegateButton
}

function Add-QuestionHeading($Question) {
  $header = [string](Get-Value $Question 'header' '')
  if ($header -ne '') {
    $headerLabel = New-TextLabel -Text $header -Size 8.5 -Bold $true -Color $script:accent
    $headerLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 2)
    Add-Row $headerLabel
  }
  $questionLabel = New-TextLabel -Text ([string](Get-Value $Question 'question' '')) -Size 11 -Bold $true
  Add-Row $questionLabel
  $detail = [string](Get-Value $Question 'detail' '')
  if ($detail -ne '') {
    $detailBox = New-WrapText -Text $detail -Size 9.8
    Add-Row $detailBox
  }
}

function Complete-Form {
  $answers = @()
  foreach ($state in $script:states) {
    $picked = @()
    foreach ($option in $state.options) {
      if ($option.selected) { $picked += [string]$option.label }
    }
    $custom = ''
    if ($null -ne $state.custom) { $custom = [string]$state.custom.Text.Trim() }
    $selected = @()
    if ($state.multi -eq $true -or $custom -eq '') { $selected = $picked }
    $item = @{ id = [string]$state.id; selected = @($selected) }
    if ($custom -ne '') { $item.custom = $custom }
    $answers += $item
  }
  $script:result = @{ action = 'answer'; answers = @($answers) }
  $script:form.Close()
}

function Add-QuickQuestion($Question) {
  $script:quickId = [string](Get-Value $Question 'id' '')
  $options = @(Get-Value $Question 'options' @())
  $optionRow = New-Object System.Windows.Forms.FlowLayoutPanel
  $optionRow.FlowDirection = [System.Windows.Forms.FlowDirection]::LeftToRight
  $optionRow.WrapContents = $true
  $optionRow.AutoSize = $true
  $optionRow.Width = 448
  $optionRow.BackColor = $script:bg
  $optionRow.Margin = New-Object System.Windows.Forms.Padding(0, 4, 0, 4)

  foreach ($option in $options) {
    $button = New-NoticeButton -Text ([string](Get-Value $option 'label' '')) -Tone ([string](Get-Value $option 'tone' 'neutral'))
    $button.Tag = [string](Get-Value $option 'label' '')
    $description = [string](Get-Value $option 'description' '')
    if ($description -ne '') {
      $tip = New-Object System.Windows.Forms.ToolTip
      $tip.SetToolTip($button, $description)
    }
    $button.Add_Click({
      param($sender, $eventArgs)
      $selected = @([string]$sender.Tag)
      $script:result = @{ action = 'answer'; answers = @(@{ id = $script:quickId; selected = $selected }) }
      $script:form.Close()
    })
    [void]$optionRow.Controls.Add($button)
  }
  Add-Row $optionRow
  $descriptionLines = @()
  foreach ($option in $options) {
    $description = [string](Get-Value $option 'description' '')
    if ($description -ne '') {
      $descriptionLines += "$(Get-Value $option 'label' '') - $description"
    }
  }
  if ($descriptionLines.Count -gt 0) {
    $descriptionLabel = New-WrapText -Text ($descriptionLines -join "`n") -Size 8.6 -Color $script:muted
    $descriptionLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 8)
    Add-Row $descriptionLabel
  }

  $allowCustom = [bool](Get-Value $Question 'allowCustom' $false)
  if ($allowCustom) {
    $customLabel = New-TextLabel -Text (Get-Value $request 'customLabel' 'Or type a custom answer...') -Size 8.5 -Color $script:muted
    $customLabel.Margin = New-Object System.Windows.Forms.Padding(0, 7, 0, 4)
    Add-Row $customLabel
    $row = New-Object System.Windows.Forms.FlowLayoutPanel
    $row.FlowDirection = [System.Windows.Forms.FlowDirection]::LeftToRight
    $row.WrapContents = $false
    $row.AutoSize = $true
    $row.Width = 448
    $row.BackColor = $script:bg
    $textBox = New-Object System.Windows.Forms.TextBox
    $textBox.Width = 294
    $textBox.Height = 32
    $textBox.BackColor = $script:box
    $textBox.ForeColor = $script:fg
    $textBox.BorderStyle = [System.Windows.Forms.BorderStyle]::None
    $textBox.Font = New-Object System.Drawing.Font('Microsoft YaHei UI', 9.5)
    $textBox.Margin = New-Object System.Windows.Forms.Padding(0, 3, 6, 0)
    $textBox.Add_MouseDown({ $script:form.Activate() })
    $script:quickText = $textBox
    [void]$row.Controls.Add($textBox)
    $customSubmit = New-NoticeButton -Text (Get-Value $request 'customSubmitLabel' 'Submit custom answer') -Tone 'approve'
    $customSubmit.Add_Click({
      param($sender, $eventArgs)
      $text = [string]$script:quickText.Text.Trim()
      if ($text -eq '') { $script:quickText.Focus(); return }
      $script:result = @{ action = 'answer'; answers = @(@{ id = $script:quickId; selected = @(); custom = $text }) }
      $script:form.Close()
    })
    [void]$row.Controls.Add($customSubmit)
    Add-Row $row
  }
}

function Add-FormQuestions {
  foreach ($question in @(Get-Value $request 'questions' @())) {
    $panel = New-Object System.Windows.Forms.FlowLayoutPanel
    $panel.FlowDirection = [System.Windows.Forms.FlowDirection]::TopDown
    $panel.WrapContents = $false
    $panel.AutoSize = $true
    $panel.Width = 448
    $panel.BackColor = $script:bg
    $panel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 4)

    $header = [string](Get-Value $question 'header' '')
    if ($header -ne '') {
      $headerLabel = New-TextLabel -Text $header -Size 8.5 -Bold $true -Color $script:accent
      $headerLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 2)
      $panel.Controls.Add($headerLabel)
      $panel.SetFlowBreak($headerLabel, $true)
    }
    $questionLabel = New-TextLabel -Text ([string](Get-Value $question 'question' '')) -Size 11 -Bold $true
    $panel.Controls.Add($questionLabel)
    $panel.SetFlowBreak($questionLabel, $true)
    $detail = [string](Get-Value $question 'detail' '')
    if ($detail -ne '') {
      $detailBox = New-WrapText -Text $detail -Size 9.8
      $panel.Controls.Add($detailBox)
      $panel.SetFlowBreak($detailBox, $true)
    }
    if ([bool](Get-Value $question 'multiSelect' $false)) {
      $multiHintText = [string](Get-Value $request 'multiHint' '')
      if ($multiHintText -ne '') {
        $multiHintLabel = New-TextLabel -Text $multiHintText -Size 8.5 -Color $script:muted
        $multiHintLabel.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 4)
        $panel.Controls.Add($multiHintLabel)
        $panel.SetFlowBreak($multiHintLabel, $true)
      }
    }

    $state = @{
      id = [string](Get-Value $question 'id' '')
      multi = [bool](Get-Value $question 'multiSelect' $false)
      allowCustom = [bool](Get-Value $question 'allowCustom' $false)
      options = @()
      custom = $null
    }

    $options = @(Get-Value $question 'options' @())
    foreach ($option in $options) {
      $control = New-NoticeButton -Text ([string](Get-Value $option 'label' '')) -Tone 'neutral'
      $control.AutoSize = $false
      $control.Width = 448
      $control.Height = 42
      $control.TextAlign = [System.Drawing.ContentAlignment]::MiddleLeft
      $control.Padding = New-Object System.Windows.Forms.Padding(14, 6, 14, 6)
      $control.Margin = New-Object System.Windows.Forms.Padding(0, 3, 0, 1)
      $entry = @{ label = [string](Get-Value $option 'label' ''); button = $control; selected = $false; state = $state }
      $control.Tag = $entry
      $control.Add_Click({
        param($sender, $eventArgs)
        $clicked = $sender.Tag
        $questionState = $clicked.state
        if ($questionState.multi -eq $true) {
          $clicked.selected = -not $clicked.selected
        } else {
          foreach ($other in $questionState.options) { $other.selected = $false }
          $clicked.selected = $true
          if ($null -ne $questionState.custom) { $questionState.custom.Text = '' }
        }
        foreach ($other in $questionState.options) { Set-ChoiceStyle $other }
      })
      $state.options += $entry
      $panel.Controls.Add($control)
      $panel.SetFlowBreak($control, $true)
      $description = [string](Get-Value $option 'description' '')
      if ($description -ne '') {
        $descriptionLabel = New-TextLabel -Text $description -Size 8.5 -Color $script:muted -MaxWidth 408
        $descriptionLabel.Margin = New-Object System.Windows.Forms.Padding(22, 0, 0, 3)
        $panel.Controls.Add($descriptionLabel)
        $panel.SetFlowBreak($descriptionLabel, $true)
      }
    }

    if ($state.allowCustom) {
      $customLabel = New-TextLabel -Text (Get-Value $request 'customLabel' 'Or type a custom answer...') -Size 8.5 -Color $script:muted
      $customLabel.Margin = New-Object System.Windows.Forms.Padding(0, 7, 0, 3)
      $panel.Controls.Add($customLabel)
      $panel.SetFlowBreak($customLabel, $true)
      $textBox = New-Object System.Windows.Forms.TextBox
      $textBox.Width = 446
      $textBox.Height = 31
      $textBox.BackColor = $script:box
      $textBox.ForeColor = $script:fg
      $textBox.BorderStyle = [System.Windows.Forms.BorderStyle]::None
      $textBox.Font = New-Object System.Drawing.Font('Microsoft YaHei UI', 9.5)
      $textBox.Margin = New-Object System.Windows.Forms.Padding(0, 0, 0, 6)
      $textBox.Add_MouseDown({ $script:form.Activate() })
      $panel.Controls.Add($textBox)
      $panel.SetFlowBreak($textBox, $true)
      $state.custom = $textBox
    }

    $script:states += $state
    Add-Row $panel
  }
}

$kind = [string](Get-Value $request 'kind' '')
Add-Header

if ($kind -eq 'approval') {
  Add-ApprovalModel
} else {
  $questions = @(Get-Value $request 'questions' @())
  $single = $questions.Count -eq 1
  $firstOptions = @()
  if ($single) { $firstOptions = @(Get-Value $questions[0] 'options' @()) }
  $firstMulti = $false
  if ($single) { $firstMulti = [bool](Get-Value $questions[0] 'multiSelect' $false) }
  $firstIntent = ''
  if ($single) { $firstIntent = [string](Get-Value $questions[0] 'intentKind' '') }
  # Approval and plan-review intents use DSH's fixed decision cards and answer
  # on click. Generic single-select questions select first and submit, like DSH.
  $quick = $single -and ($firstOptions.Count -gt 0) -and (-not $firstMulti) -and ($firstIntent -eq 'approval' -or $firstIntent -eq 'plan-review')

  if ($quick) {
    Add-QuestionHeading $questions[0]
    Add-QuickQuestion $questions[0]
    Add-DelegateButton
  } else {
    Add-FormQuestions
    $submit = New-NoticeButton -Text (Get-Value $request 'submitLabel' 'Submit answer') -Tone 'approve'
    $submit.Add_Click({ param($sender, $eventArgs) Complete-Form })
    [void]$script:footer.Controls.Add($submit)
    Add-DelegateButton
  }
}

if ([Math]::Abs($script:dpiScale - 1) -gt 0.01) {
  $script:form.Scale((New-Object System.Drawing.SizeF($script:dpiScale, $script:dpiScale)))
}

$script:content.PerformLayout()
$script:footer.PerformLayout()
$contentHeight = [int][Math]::Ceiling($script:content.GetPreferredSize((New-Object System.Drawing.Size(0, 0))).Height)
$footerHeight = [int][Math]::Ceiling($script:footer.GetPreferredSize((New-Object System.Drawing.Size($script:form.Width, 0))).Height)
$desiredHeight = $contentHeight + $footerHeight + $script:root.Padding.Vertical + $script:form.Padding.Vertical
$desiredHeight = [int][Math]::Ceiling($desiredHeight)
$desiredHeight += [int][Math]::Ceiling(24 * $script:dpiScale)
$minHeight = [int](250 * $script:dpiScale)
$maxHeight = [int](680 * $script:dpiScale)
if ($desiredHeight -lt $minHeight) { $desiredHeight = $minHeight }
if ($desiredHeight -gt $maxHeight) { $desiredHeight = $maxHeight }
$script:form.Height = $desiredHeight

$script:form.Add_FormClosing({
  param($sender, $eventArgs)
  if ($null -eq $script:result) { $script:result = @{ action = 'delegate' } }
})
$script:form.Add_KeyDown({
  param($sender, $eventArgs)
  if ($eventArgs.KeyCode -eq [System.Windows.Forms.Keys]::Escape) {
    $eventArgs.SuppressKeyPress = $true
    Set-DelegateResult
  }
})
$script:form.Add_Shown({
  param($sender, $eventArgs)
  $area = [System.Windows.Forms.Screen]::FromControl($sender).WorkingArea
  if ($sender.Height -gt ($area.Height - 48)) { $sender.Height = $area.Height - 48 }
  $offset = [Math]::Min($Slot, 6) * 26 * $script:dpiScale
  $sender.Left = $area.Right - $sender.Width - 16 - $offset
  $sender.Top = $area.Bottom - $sender.Height - 16 - $offset
  $radius = [int](16 * $script:dpiScale)
  $diameter = $radius * 2
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddArc(0, 0, $diameter, $diameter, 180, 90)
  $path.AddArc($sender.Width - $diameter, 0, $diameter, $diameter, 270, 90)
  $path.AddArc($sender.Width - $diameter, $sender.Height - $diameter, $diameter, $diameter, 0, 90)
  $path.AddArc(0, $sender.Height - $diameter, $diameter, $diameter, 90, 90)
  $path.CloseFigure()
  $sender.Region = New-Object System.Drawing.Region($path)
  Set-RoundedControlTree -Container $sender
  try { [System.Media.SystemSounds]::Asterisk.Play() } catch { }
  [Console]::Out.WriteLine('{"ready":true}')
  [Console]::Out.Flush()
})

try {
  [System.Windows.Forms.Application]::Run($script:form)
} catch {
  if ($null -eq $script:result) { $script:result = @{ action = 'delegate' } }
}
if ($null -eq $script:result) { $script:result = @{ action = 'delegate' } }
Write-Result $script:result
