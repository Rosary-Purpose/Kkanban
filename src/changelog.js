// Version history shown from the version badge in the Settings header.
// Newest first. When cutting a release: bump "version" in
// src-tauri/tauri.conf.json (+ Cargo.toml / package.json), add a `date` to
// that entry, and start the next one above it.
//
// 1.0 and 1.1 were retroactively numbered - both originally built as 0.1.0.
// An entry with no date is the one currently in progress (not built yet).
export const CHANGELOG = [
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
