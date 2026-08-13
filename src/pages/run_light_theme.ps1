$files = Get-ChildItem -Path . -Filter '*.tsx' -File

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw

    # Core card / container backgrounds
    $content = $content -replace 'bg-slate-900 border border-slate-800/80', 'bg-white border border-slate-200'
    $content = $content -replace 'bg-slate-900 border border-slate-800', 'bg-white border border-slate-200'
    $content = $content -replace '"bg-slate-900"', '"bg-white"'
    $content = $content -replace '"bg-slate-950"', '"bg-slate-50"'
    
    # Text colors
    $content = $content -replace 'font-black text-white', 'font-black text-slate-900'
    $content = $content -replace 'font-extrabold text-white', 'font-extrabold text-slate-900'
    $content = $content -replace 'font-bold text-white', 'font-bold text-slate-900'
    $content = $content -replace 'font-semibold text-white', 'font-semibold text-slate-900'
    $content = $content -replace 'text-white tracking-tight', 'text-slate-900 tracking-tight'
    $content = $content -replace 'text-white flex', 'text-slate-900 flex'
    $content = $content -replace '"text-white"', '"text-slate-900"'
    $content = $content -replace 'text-slate-400">', 'text-slate-500">'
    $content = $content -replace '"text-slate-400 ', '"text-slate-500 '
    $content = $content -replace '"text-slate-300"', '"text-slate-700"'
    $content = $content -replace '"text-slate-200"', '"text-slate-800"'
    $content = $content -replace 'text-slate-200}', 'text-slate-800}'
    
    # Border and hover
    $content = $content -replace 'border-slate-800', 'border-slate-200'
    $content = $content -replace 'border-slate-700', 'border-slate-300'
    $content = $content -replace 'hover:border-slate-700', 'hover:border-slate-300'
    $content = $content -replace 'divide-slate-800', 'divide-slate-200'
    $content = $content -replace 'hover:bg-slate-800', 'hover:bg-slate-100'
    $content = $content -replace 'hover:bg-slate-700', 'hover:bg-slate-200'
    $content = $content -replace '"bg-slate-800"', '"bg-slate-100"'
    $content = $content -replace 'bg-slate-800 ', 'bg-slate-100 '
    $content = $content -replace 'bg-slate-950 ', 'bg-slate-50 '
    $content = $content -replace 'bg-slate-950/', 'bg-slate-50/'
    
    # Accent colors - reduce brightness for light bg
    $content = $content -replace '"text-brand-400"', '"text-brand-600"'
    $content = $content -replace '"text-brand-300"', '"text-brand-700"'
    $content = $content -replace '"text-emerald-400"', '"text-emerald-600"'
    $content = $content -replace '"text-rose-400"', '"text-rose-600"'
    $content = $content -replace '"text-amber-400"', '"text-amber-600"'
    $content = $content -replace '"text-purple-400"', '"text-purple-600"'
    $content = $content -replace '"text-sky-400"', '"text-sky-600"'
    $content = $content -replace '"text-teal-400"', '"text-teal-600"'
    $content = $content -replace '"text-indigo-400"', '"text-indigo-600"'
    $content = $content -replace '"text-blue-400"', '"text-blue-600"'
    
    # Status badge backgrounds (dark -> light)
    $content = $content -replace 'bg-emerald-950 border-emerald-800 text-emerald-300', 'bg-emerald-50 border-emerald-200 text-emerald-700'
    $content = $content -replace 'bg-amber-950 border-amber-800 text-amber-300', 'bg-amber-50 border-amber-200 text-amber-700'
    $content = $content -replace 'bg-rose-950 border-rose-800 text-rose-300', 'bg-rose-50 border-rose-200 text-rose-700'
    $content = $content -replace 'bg-blue-950 border-blue-800 text-blue-300', 'bg-blue-50 border-blue-200 text-blue-700'
    $content = $content -replace 'bg-purple-950 border-purple-800 text-purple-300', 'bg-purple-50 border-purple-200 text-purple-700'
    $content = $content -replace 'bg-teal-950 border-teal-800 text-teal-300', 'bg-teal-50 border-teal-200 text-teal-700'
    $content = $content -replace 'bg-indigo-950 border-indigo-800 text-indigo-300', 'bg-indigo-50 border-indigo-200 text-indigo-700'
    $content = $content -replace 'bg-sky-950 border-sky-800 text-sky-300', 'bg-sky-50 border-sky-200 text-sky-700'
    $content = $content -replace 'bg-slate-800 border-slate-700 text-slate-600', 'bg-slate-100 border-slate-200 text-slate-600'
    
    # KPI card dark badge patterns
    $content = $content -replace 'bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/50', 'bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200'
    $content = $content -replace 'bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-800/50', 'bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200'
    $content = $content -replace 'bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-800/50', 'bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200'
    
    # KPI icon backgrounds
    $content = $content -replace 'bg-blue-950 text-blue-600 border border-blue-200', 'bg-blue-50 text-blue-600 border border-blue-200'
    $content = $content -replace 'bg-purple-950 text-purple-600 border border-purple-200', 'bg-purple-50 text-purple-600 border border-purple-200'
    $content = $content -replace 'bg-teal-950 text-teal-600 border border-teal-200', 'bg-teal-50 text-teal-600 border border-teal-200'
    $content = $content -replace 'bg-emerald-950 text-emerald-600 border border-emerald-200', 'bg-emerald-50 text-emerald-600 border border-emerald-200'
    $content = $content -replace 'bg-rose-950 text-rose-600 border border-rose-200', 'bg-rose-50 text-rose-600 border border-rose-200'
    $content = $content -replace 'bg-amber-950 text-amber-600 border border-amber-200', 'bg-amber-50 text-amber-600 border border-amber-200'
    $content = $content -replace 'bg-indigo-950 text-indigo-600 border border-indigo-200', 'bg-indigo-50 text-indigo-600 border border-indigo-200'
    $content = $content -replace 'bg-sky-950 text-sky-600 border border-sky-200', 'bg-sky-50 text-sky-600 border border-sky-200'
    
    # Original dark icon backgrounds (before they got converted above)
    $content = $content -replace 'bg-blue-950 text-blue-400 border border-blue-200', 'bg-blue-50 text-blue-600 border border-blue-200'
    $content = $content -replace 'bg-purple-950 text-purple-400 border border-purple-200', 'bg-purple-50 text-purple-600 border border-purple-200'
    $content = $content -replace 'bg-teal-950 text-teal-400 border border-teal-200', 'bg-teal-50 text-teal-600 border border-teal-200'
    $content = $content -replace 'bg-emerald-950 text-emerald-400 border border-emerald-200', 'bg-emerald-50 text-emerald-600 border border-emerald-200'
    $content = $content -replace 'bg-rose-950 text-rose-400 border border-rose-200', 'bg-rose-50 text-rose-600 border border-rose-200'
    $content = $content -replace 'bg-amber-950 text-amber-400 border border-amber-200', 'bg-amber-50 text-amber-600 border border-amber-200'
    $content = $content -replace 'bg-indigo-950 text-indigo-400 border border-indigo-200', 'bg-indigo-50 text-indigo-600 border border-indigo-200'
    $content = $content -replace 'bg-sky-950 text-sky-400 border border-sky-200', 'bg-sky-50 text-sky-600 border border-sky-200'
    
    # Modal backdrop
    $content = $content -replace 'bg-slate-950/80 backdrop-blur-sm', 'bg-slate-900/60 backdrop-blur-sm'
    
    # Input fields
    $content = $content -replace 'placeholder-slate-500', 'placeholder-slate-400'
    
    # Table header
    $content = $content -replace '"bg-slate-50 text-slate-500', '"bg-slate-50 text-slate-500'
    
    Set-Content $file.FullName $content -NoNewline
}
Write-Host "Done replacing colors in all page TSX files"
