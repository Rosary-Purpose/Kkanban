; Installer hooks (bundle.windows.nsis.installerHooks in tauri.conf.json).

; Installing a new version by hand first runs the old uninstaller without
; /UPDATE, and that deletes kkanban's Run entry ("Start kkanban when Windows
; starts"). The app only re-adds it the next time it's opened, so a PC
; restarted before then wouldn't start kkanban. The app mirrors the setting
; to HKCU\Software\kkanban\StartWithWindows (see src-tauri/src/startup.rs);
; put the entry back here when it says the setting is on.
;
; Versions up to 1.5.1 didn't write the mirror. Without it, fall back to
; Windows' own record under Explorer\StartupApproved\Run, which outlives the
; Run entry: if kkanban is listed there it was set to start before. (If it
; was turned off in kkanban since, the app removes the entry again the next
; time it opens; if it was disabled in Task Manager, that record keeps it from
; running anyway.)
!macro NSIS_HOOK_POSTINSTALL
  StrCpy $1 0 ; 1 = restore the Run entry
  ClearErrors
  ReadRegDWORD $0 HKCU "Software\kkanban" "StartWithWindows"
  ${IfNot} ${Errors}
    ${IfThen} $0 = 1 ${|} StrCpy $1 1 ${|}
  ${Else}
    StrCpy $2 0
    ${Do}
      EnumRegValue $0 HKCU "Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run" $2
      ${IfThen} $0 == "" ${|} ${Break} ${|}
      ${If} $0 == "${PRODUCTNAME}"
        StrCpy $1 1
        ${Break}
      ${EndIf}
      IntOp $2 $2 + 1
    ${Loop}
  ${EndIf}
  ${If} $1 = 1
    WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "${PRODUCTNAME}" "$\"$INSTDIR\${MAINBINARYNAME}.exe$\" --minimized"
  ${EndIf}
!macroend

; The mirror goes along with the rest of the app's data when "Delete the
; application data" is checked on a real uninstall.
!macro NSIS_HOOK_POSTUNINSTALL
  ${If} $DeleteAppDataCheckboxState = 1
  ${AndIf} $UpdateMode <> 1
    DeleteRegKey HKCU "Software\kkanban"
  ${EndIf}
!macroend
