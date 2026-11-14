// "Start kkanban when Windows starts" (Settings > Startup). Windows runs
// everything listed under the current user's Run key at sign-in; kkanban
// adds itself there with --minimized, which marks "started at sign-in"; the
// window then opens minimized only if Settings > "Open minimized in the
// taskbar" is on (revealWindow in main.js). Its main job at that point is
// checking for reminders that were missed while the PC was off - Windows
// itself delivers the scheduled ones (see alarms.rs).
//
// The setting is also mirrored to HKCU\Software\kkanban\StartWithWindows,
// because installing a new version by hand runs the old uninstaller, which
// deletes the Run entry. The installer hook (windows/hooks.nsh) reads the
// mirror and puts the entry back, so a new version still starts at the next
// sign-in even if it isn't opened first.

const RUN_KEY: &str = r"Software\Microsoft\Windows\CurrentVersion\Run";
const VALUE_NAME: &str = "kkanban";
pub const MINIMIZED_ARG: &str = "--minimized";
const SETTINGS_KEY: &str = r"Software\kkanban";
const MIRROR_VALUE: &str = "StartWithWindows";

// True when this copy was started by the Run entry above.
#[tauri::command]
pub fn launched_minimized() -> bool {
    std::env::args().any(|a| a == MINIMIZED_ARG)
}

// Adds or removes the Run entry. Skipped in dev builds, so `tauri dev`
// never registers a throwaway debug exe to launch at every sign-in.
#[tauri::command]
pub fn set_start_with_windows(enabled: bool) -> Result<(), String> {
    if cfg!(debug_assertions) {
        let _ = enabled;
        return Ok(());
    }
    #[cfg(windows)]
    {
        let key = windows_registry::CURRENT_USER.create(RUN_KEY).map_err(|e| e.message().to_string())?;
        if enabled {
            let exe = std::env::current_exe().map_err(|e| e.to_string())?;
            let cmd = format!("\"{}\" {}", exe.display(), MINIMIZED_ARG);
            key.set_string(VALUE_NAME, &cmd).map_err(|e| e.message().to_string())?;
        } else if key.get_string(VALUE_NAME).is_ok() {
            key.remove_value(VALUE_NAME).map_err(|e| e.message().to_string())?;
        }
        let settings = windows_registry::CURRENT_USER.create(SETTINGS_KEY).map_err(|e| e.message().to_string())?;
        settings.set_u32(MIRROR_VALUE, enabled as u32).map_err(|e| e.message().to_string())?;
        return Ok(());
    }
    #[cfg(not(windows))]
    {
        let _ = enabled;
        Ok(())
    }
}
