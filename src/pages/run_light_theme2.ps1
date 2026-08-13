$dirs = @('e:\Projects\eOzka-healthOS\src\pages', 'e:\Projects\eOzka-healthOS\src\components')
foreach ($dir in $dirs) {
    $files = Get-ChildItem -Path $dir -Filter '*.tsx' -Recurse -File
    foreach ($file in $files) {
        $c = Get-Content $file.FullName -Raw

        # Fix remaining icon badge dark backgrounds (regex)
        $c = $c -replace 'bg-blue-950 text-blue-\d+ border border-blue-\d+/\d+', 'bg-blue-50 text-blue-600 border border-blue-200'
        $c = $c -replace 'bg-purple-950 text-purple-\d+ border border-purple-\d+/\d+', 'bg-purple-50 text-purple-600 border border-purple-200'
        $c = $c -replace 'bg-teal-950 text-teal-\d+ border border-teal-\d+/\d+', 'bg-teal-50 text-teal-600 border border-teal-200'
        $c = $c -replace 'bg-emerald-950 text-emerald-\d+ border border-emerald-\d+/\d+', 'bg-emerald-50 text-emerald-600 border border-emerald-200'
        $c = $c -replace 'bg-rose-950 text-rose-\d+ border border-rose-\d+/\d+', 'bg-rose-50 text-rose-600 border border-rose-200'
        $c = $c -replace 'bg-amber-950 text-amber-\d+ border border-amber-\d+/\d+', 'bg-amber-50 text-amber-600 border border-amber-200'
        $c = $c -replace 'bg-sky-950 text-sky-\d+ border border-sky-\d+/\d+', 'bg-sky-50 text-sky-600 border border-sky-200'
        $c = $c -replace 'bg-indigo-950 text-indigo-\d+ border border-indigo-\d+/\d+', 'bg-indigo-50 text-indigo-600 border border-indigo-200'
        $c = $c -replace 'bg-brand-950 text-brand-\d+ border border-brand-\d+/\d+', 'bg-brand-50 text-brand-600 border border-brand-200'
        $c = $c -replace 'bg-brand-950 text-brand-\d+', 'bg-brand-50 text-brand-700'

        # Fix chart tooltip dark styles (literal string)
        $old_tooltip = "backgroundColor: '#0f172a', borderColor: '#334155'"
        $new_tooltip = "backgroundColor: '#ffffff', borderColor: '#e2e8f0'"
        $c = $c.Replace($old_tooltip, $new_tooltip)

        # Fix chart axis stroke colors
        $c = $c.Replace('stroke="#1e293b"', 'stroke="#f1f5f9"')
        $c = $c.Replace('stroke="#64748b"', 'stroke="#94a3b8"')

        # AI button dark purple -> light purple
        $c = $c -replace 'bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 text-purple-300', 'bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700'
        $c = $c.Replace('text-purple-400', 'text-purple-600')

        # Fix opacity-suffixed dark backgrounds
        $c = $c -replace 'bg-emerald-950/60', 'bg-emerald-50'
        $c = $c -replace 'bg-amber-950/60', 'bg-amber-50'
        $c = $c -replace 'bg-rose-950/60', 'bg-rose-50'
        $c = $c -replace 'bg-blue-950/60', 'bg-blue-50'
        $c = $c -replace 'bg-purple-950/60', 'bg-purple-50'
        $c = $c -replace 'bg-brand-950/60', 'bg-brand-50'

        # Time range button inactive color
        $c = $c.Replace("'text-slate-400 hover:text-white'", "'text-slate-600 hover:text-slate-900'")

        # hover:text-white -> hover:text-slate-900
        $c = $c -replace 'hover:text-white', 'hover:text-slate-900'

        # Table row hover style
        $c = $c -replace 'hover:bg-slate-100/40', 'hover:bg-slate-50'
        $c = $c -replace 'hover:bg-slate-100/60', 'hover:bg-slate-50'

        # text-slate-400 in className strings -> text-slate-500
        $c = $c -replace '"text-xs text-slate-400"', '"text-xs text-slate-500"'
        $c = $c -replace '"text-\[11px\] text-slate-400"', '"text-[11px] text-slate-500"'
        $c = $c -replace '"text-\[10px\] text-slate-400"', '"text-[10px] text-slate-500"'

        # Fix emerald green badge text for KPI trend (was text-emerald-400)
        $c = $c.Replace('text-emerald-400 flex items-center', 'text-emerald-600 flex items-center')

        # Fix sub-cards inside emergency panel
        $c = $c.Replace('border-t border-slate-50', 'border-t border-slate-200')

        Set-Content $file.FullName $c -NoNewline
    }
}
Write-Host "Second pass complete"
