; Installer hooks (bundle.windows.nsis.installerHooks in tauri.conf.json).

; Installing a new version by hand first runs the old uninstaller without
; /UPDATE, and that deletes kkanban's Run entry ("Start kkanban when Windows
; starts"). The app only re-adds it the next time it's opened, so a PC
; restarted before then wouldn't start kkanban. The app mirrors the setting
; to HKCU\Software\kkanban\StartWithWindows (see src-tauri/src/startup.rs);
; put the entry back here when it says the setting is on.
!macro NSIS_HOOK_POSTINSTALL
  ClearErrors
  ReadRegDWORD $0 HKCU "Software\kkanban" "StartWithWindows"
  ${IfNot} ${Errors}
  ${AndIf} $0 = 1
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
