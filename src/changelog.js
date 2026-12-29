// Version history shown from the version badge in the Settings header.
// Newest first. When cutting a release: bump "version" in
// src-tauri/tauri.conf.json (+ Cargo.toml / package.json), add a `date` to
// that entry, and start the next one above it.
//
// 1.0 and 1.1 were retroactively numbered - both originally built as 0.1.0.
// An entry with no date is the one currently in progress (not built yet).
export const CHANGELOG = [
  {
    version: "1.5.4",
    date: "2026-12-29",
    title: "Pomodoro volume",
    items: [
      "Volume slider and mute button for the Pomodoro sounds, in the timer panel and in Settings",
    ],
  },
  {
    version: "1.5.3",
    date: "2026-11-28",
    title: "Notification clicks",
    items: [
      "Clicking any kkanban notification now opens the app, and brings it to the front if it's already running",
      "Pomodoro notifications open the Pomodoro panel; test notifications open Settings at Notifications",
    ],
  },
  {
    version: "1.5.2",
    date: "2026-11-14",
    title: "Startup fix",
    items: [
      "Installing an update no longer turns off starting kkanban with Windows",
    ],
  },
  {
    version: "1.5.1",
    date: "2026-11-13",
    title: "Startup",
    items: [
      "Started with Windows, kkanban now opens normally instead of hiding as a minimized taskbar button",
      "Settings: \"Open minimized in the taskbar\" under Start kkanban when Windows starts, for the old behavior",
    ],
  },
  {
    version: "1.5.0",
    date: "2026-11-07",
    title: "Notifications",
    items: [
      "Fix: notifications for deadlines with a time were never actually scheduled with Windows",
      "Deadlines with a date but no time now notify too, at the Default notification time (9:00 AM unless changed)",
      "Notifications missed while kkanban was closed or the PC was off show in a \"While you were away\" window when it opens",
      "🔔 in the header lists missed and snoozed notifications: open, complete, snooze or dismiss each one",
      "Snooze for 30 minutes, 3 hours or until tomorrow, from the list or from the Windows notification",
      "Several all-day deadlines on the same day come as one notification (\"Due today: 3 deadlines\")",
      "Settings: one Allow notifications switch, with Windows notifications, Pomodoro, Default notification time and Reminder under it",
      "Heads-up is now called Reminder (\"Reminder 1 hour before deadline\")",
      "Due date pickers say when the notification goes off",
      "Settings warns when Windows is blocking kkanban's notifications, and can send a test notification",
      "Start kkanban when Windows starts (on by default), minimized in the taskbar",
      "Whiteboard: dragging a corner keeps the shape's proportions; hold Shift to resize freely",
    ],
  },
  {
    version: "1.4.0",
    date: "2026-11-01",
    title: "Complete & move",
    items: [
      "Complete → next column and Complete → Complete column, from a card's right-click menu or the ▾ beside Mark as Complete",
      "Each board has a Complete column (set from a column's ⋯ menu, or found by name) with an icon you can pick",
      "Cards moved into the Complete column are marked complete, and un-completed when moved back out (both can be turned off in Settings)",
      "Hover ✓ on cards to complete them; Shift+click sends them to the Complete column",
      "Shortcuts for the card under the mouse: C complete, N complete → next, F complete → Complete column, E open",
      "Move to column in a card's right-click menu",
      "Archive completed cards / Archive all cards in a column's ⋯ menu",
      "Cards remember when they were completed, shown on the card window's Completed button",
      "The hover checklist button reads \"+ Add checklist item\", or \"+ Add to checklist\" once a card has items",
    ],
  },
  {
    version: "1.3.0",
    date: "2026-11-01",
    title: "Search, quick checklist add & shortcuts",
    items: [
      "Hover a card for \"Add checklist item +\" to add checklist items without opening it",
      "Keyboard shortcuts list (Settings, or press ?)",
      "Search also matches notes and label names, highlights matches, shows where each card matched, and counts results",
      "Checklist add box placeholder now reads \"Checklist item\"",
      "Fix: Undo for a deleted card or column did nothing if its board was archived in the meantime",
    ],
  },
  {
    version: "1.2.0",
    date: "2026-11-01",
    title: "Refinements & fixes",
    items: [
      "Whiteboard export to PNG / SVG",
      "Click a checklist item's text to edit it in place",
      "Click a card's due date pill to change the date or time without opening the card",
      "Calendar: Today button (or T), previous/next deadline jumps, and clicking an entry opens its card or the board's due date",
      "Checklist \"Add item\" box lines up with the items, with a + in place of the Add button",
      "Pasting several lines into the checklist adds one item per line",
      "Escape closes the card detail view (saving it)",
      "Filter button moved into the search box",
      "Settings no longer shifts when expanding \"More info\"",
      "Version history (this page)",
      "No more flash of the default theme on launch - the window appears once fully drawn",
      "Ctrl+F focuses search; Upcoming sidebar items open their card",
      "Fix: an unreadable data file is now moved aside instead of overwritten",
      "Fix: data file saves are atomic (no truncated file after a crash)",
      "Fix: cards dragged to another column ignored clicks until a refresh",
      "Fix: completing a repeating card from its detail view could re-enable the repeat",
      "Fix: calendar Prev/Next skipped months near the end of a month",
      "Fix: Upcoming sidebar ordering and completed cards showing as overdue",
      "Fix: unsaved card edits lost when an alarm opened another card",
      "Fix: Escape in board rename still saved the new name",
      "Fix: imported backups are sanitized against embedded scripts",
    ],
  },
  {
    version: "1.1.0",
    date: "2026-09-24",
    title: "Whiteboard update",
    items: [
      "Per-board whiteboard pages: shapes, pen, eraser, connectors, photos, copy/paste, undo",
      "Due-time alarms via Windows notifications",
      "Sidebar board categories with drag-and-drop",
      "Card copy/paste/duplicate and move/copy to another board",
      "Undo for deleted cards and columns (toast + Ctrl+Z)",
      "Daily automatic backups (last 14 kept)",
      "Filter cards by label / hide completed",
      "Recurring cards (daily / weekly / monthly)",
      "Saved custom colors in the color picker",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-09-20",
    title: "First release",
    items: [
      "Multiple boards with drag-and-drop columns and cards",
      "Cards with emoji, colors, due dates, labels, checklists and comments",
      "Rich-text descriptions",
      "Calendar view",
      "Board background images and patterns",
      "Dark, Light, Lavender and Christmas themes",
      "Pomodoro timer",
      "Search",
    ],
  },
];
