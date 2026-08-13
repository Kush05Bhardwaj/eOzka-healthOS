$dirs = @('e:\Projects\eOzka-healthOS\src\pages', 'e:\Projects\eOzka-healthOS\src\components')
foreach ($dir in $dirs) {
    $files = Get-ChildItem -Path $dir -Filter '*.tsx' -Recurse -File
    foreach ($file in $files) {
        $c = Get-Content $file.FullName -Raw

        # Fix remaining text-white on light backgrounds
        # Input text color
        $c = $c -replace 'text-xs text-white placeholder', 'text-xs text-slate-900 placeholder'
        $c = $c -replace 'text-white focus:outline-none', 'text-slate-900 focus:outline-none'
        $c = $c -replace 'text-white placeholder-slate-400', 'text-slate-900 placeholder-slate-400'
        
        # Button View EMR text-white on light bg
        $c = $c -replace 'bg-slate-100 hover:bg-slate-200 text-white font-semibold', 'bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold'
        $c = $c -replace 'bg-slate-100 hover:bg-slate-200 text-white', 'bg-slate-100 hover:bg-slate-200 text-slate-700'
        
        # Select text-slate-300 -> text-slate-700
        $c = $c -replace 'text-xs text-slate-300 rounded', 'text-xs text-slate-700 rounded'
        $c = $c -replace 'text-xs text-slate-700 font-normal', 'text-xs text-slate-700 font-normal'
        
        # tbody text colors
        $c = $c -replace 'divide-slate-200/60 text-slate-200', 'divide-slate-200/60 text-slate-800'
        $c = $c -replace 'divide-y divide-slate-200 text-slate-200', 'divide-y divide-slate-200 text-slate-800'
        
        # blood group badge
        $c = $c -replace 'bg-slate-100 text-slate-300 font-mono', 'bg-slate-100 text-slate-700 font-mono'
        
        # Patient name link hover
        $c = $c -replace 'hover:text-brand-300', 'hover:text-brand-600'
        
        # text-brand-300 inline
        $c = $c -replace '"text-brand-300"', '"text-brand-700"'
        $c = $c -replace 'font-mono font-bold text-brand-300', 'font-mono font-bold text-brand-700'
        $c = $c -replace 'font-mono text-brand-300', 'font-mono text-brand-700'
        $c = $c -replace 'text-brand-300', 'text-brand-700'
        
        # text-emerald-300, text-rose-300, text-amber-300, text-sky-300, text-indigo-300
        $c = $c -replace 'text-emerald-300', 'text-emerald-700'
        $c = $c -replace 'text-rose-300', 'text-rose-700'
        $c = $c -replace 'text-amber-300', 'text-amber-700'
        $c = $c -replace 'text-sky-300', 'text-sky-700'
        $c = $c -replace 'text-indigo-300', 'text-indigo-700'
        $c = $c -replace 'text-purple-300', 'text-purple-700'
        $c = $c -replace 'text-teal-300', 'text-teal-700'
        $c = $c -replace 'text-blue-300', 'text-blue-700'

        # Appointment status badges in table
        $c = $c -replace "'bg-purple-50 border-purple-200 text-purple-700'", "'bg-purple-50 border-purple-200 text-purple-700'"
        $c = $c -replace "'bg-blue-50 border-blue-200 text-blue-700'", "'bg-blue-50 border-blue-200 text-blue-700'"
        $c = $c -replace "'bg-emerald-50 border-emerald-200 text-emerald-700'", "'bg-emerald-50 border-emerald-200 text-emerald-700'"
        $c = $c -replace "'bg-slate-100 border-slate-300 text-slate-600'", "'bg-slate-100 border-slate-300 text-slate-600'"
        
        # Fix hover:text-brand-300 in apt table links
        $c = $c -replace 'hover:text-brand-300', 'hover:text-brand-600'
        
        # Cancel button
        $c = $c -replace 'bg-slate-100 text-slate-700 hover:text-slate-900', 'bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900'

        # Emerald occupancy rate
        $c = $c -replace 'text-emerald-400 mt-2', 'text-emerald-600 mt-2'
        
        # Rose animate-pulse
        $c = $c -replace 'text-rose-400 animate-pulse', 'text-rose-600 animate-pulse'
        
        # Lab/etc inline  text- badges
        $c = $c -replace 'text-amber-300 font-medium', 'text-amber-700 font-medium'
        $c = $c -replace 'text-indigo-300 font-medium', 'text-indigo-700 font-medium'
        $c = $c -replace 'text-emerald-400 font-semibold', 'text-emerald-600 font-semibold'
        
        # Fix bg-slate-50 border border-slate-200/80 -> no alpha
        $c = $c -replace 'border-slate-200/80', 'border-slate-200'
        
        # Fix emergency sub-card bg
        $c = $c -replace 'bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors space-y-2', 'bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors space-y-2'
        
        Set-Content $file.FullName $c -NoNewline
    }
}
Write-Host "Third pass complete"
