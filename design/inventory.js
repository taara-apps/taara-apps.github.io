// Taara master inventory: every UI element found in GTK 4 + libadwaita, KDE Kirigami,
// Apple HIG, Windows (WinUI/Fluent), Google Material 3, HarmonyOS (ArkUI),
// Chinese web systems (Ant Design, TDesign, Arco, Semi) and enterprise systems (IBM Carbon, Adobe Spectrum, SAP Fiori).
// Source keys: G GTK/libadwaita · K KDE · A Apple · W Windows · M Material · H HarmonyOS · C Ant/TDesign/Arco · E Carbon/Spectrum/Fiori
// st: "sys" = drawn by GNOME Shell or a portal, so apps can't restyle it; "no" = left out of Taara on purpose (reason in note).
window.GROUPS = [
  ["found", "Foundations"],
  ["act", "Buttons and actions"],
  ["sel", "Selection"],
  ["txt", "Text input"],
  ["pick", "Pickers"],
  ["nav", "Navigation"],
  ["menu", "Menus and popups"],
  ["dlg", "Dialogs and windows"],
  ["list", "Lists and collections"],
  ["lay", "Layout and containers"],
  ["stat", "Status and feedback"],
  ["cont", "Content and media"],
  ["sys", "System surfaces"]
];
window.INV = [
  // Foundations
  {id:"accent", g:"found", n:"Accent colour", src:"GKAWMHCE", also:"Accent, theme colour, brand colour"},
  {id:"font", g:"found", n:"Typeface", src:"GKAWMHCE", also:"Cantarell, SF Pro, Segoe UI, Roboto, HarmonyOS Sans, PingFang"},
  {id:"surface", g:"found", n:"Surfaces and colour scheme", src:"GKAWMHCE", also:"Window, view and fill colours; light and dark"},
  {id:"type", g:"found", n:"Text styles", src:"GKAWMHCE", also:"Labels, headings, body, captions, numbers (Label, TextBlock, Typography)"},
  {id:"icons", g:"found", n:"Icon style", src:"GKAWMHCE", also:"Symbolic icons, SF Symbols, Fluent icons, Material Symbols, HarmonyOS Symbol"},
  {id:"shadow", g:"found", n:"Elevation and shadows", src:"GKAWMHCE", also:"Depth of cards, menus and dialogs"},
  {id:"focus", g:"found", n:"Focus ring", src:"GKAWMHCE", also:"Keyboard focus indicator"},
  {id:"motion", g:"found", n:"Motion", src:"GKAWMHCE", also:"Easing and speed of transitions"},
  {id:"selcolor", g:"found", n:"Selection highlight", src:"GKAWMHE", also:"Selected rows and selected text"},

  // Buttons and actions
  {id:"button", g:"act", n:"Button", src:"GKAWMHCE", also:"Push button, filled, tonal, text button"},
  {id:"iconbtn", g:"act", n:"Icon button", src:"GKAWMHCE", also:"Tool button, circular button, flat button"},
  {id:"togglebtn", g:"act", n:"Toggle button", src:"GKAWMC", also:"Sticky button that stays pressed"},
  {id:"splitbtn", g:"act", n:"Split button", src:"GAWMCE", also:"AdwSplitButton, SplitButton"},
  {id:"menubtn", g:"act", n:"Menu button", src:"GKAWMCE", also:"Pull-down button, dropdown button, MenuButton"},
  {id:"link", g:"act", n:"Link", src:"GKAWMHCE", also:"LinkButton, Hyperlink"},
  {id:"fab", g:"act", n:"Floating action button", src:"MCH", also:"FAB, FloatButton, back-to-top"},
  {id:"btngroup", g:"act", n:"Button group", src:"GKAWMCE", also:"Linked buttons, button group, toolbar group"},

  // Selection
  {id:"check", g:"sel", n:"Check box", src:"GKAWMHCE", also:"CheckButton, CheckboxGroup"},
  {id:"radio", g:"sel", n:"Radio button", src:"GKAWMHCE", also:"Option button"},
  {id:"switch", g:"sel", n:"Switch", src:"GKAWMHCE", also:"Toggle, toggle switch, Toggle (ArkUI)"},
  {id:"toggle", g:"sel", n:"Toggle group", src:"GKAWMCE", also:"Segmented control, segmented button, content switcher, AdwToggleGroup"},
  {id:"slider", g:"sel", n:"Slider", src:"GKAWMHCE", also:"Scale, range slider"},
  {id:"stepper", g:"sel", n:"Stepper", src:"GAWHCE", also:"SpinButton, NumberBox, InputNumber, Counter"},
  {id:"dropdown", g:"sel", n:"Dropdown", src:"GKAWMHCE", also:"Pop-up button, ComboBox, Select, AdwComboRow"},
  {id:"rating", g:"sel", n:"Rating", src:"AWHC", also:"Rate, rating indicator, stars"},
  {id:"chips", g:"sel", n:"Chips and tags", src:"KMCE", also:"Filter chips, Tag, token, InputTag"},
  {id:"transfer", g:"sel", n:"Dual list", src:"C", also:"Transfer list, Move items between two lists (Ant Transfer)"},
  {id:"cascader", g:"sel", n:"Nested menu", src:"CH", also:"Cascader, Multi-level picker, TreeSelect, TextPicker cascade"},

  // Text input
  {id:"entry", g:"txt", n:"Text field", src:"GKAWMHCE", also:"Entry, TextBox, Input, TextInput, AdwEntryRow"},
  {id:"search", g:"txt", n:"Search field", src:"GKAWMHCE", also:"SearchEntry, SearchBar, AutoSuggestBox"},
  {id:"password", g:"txt", n:"Password field", src:"GKAWMHC", also:"PasswordEntry, PasswordBox, AdwPasswordEntryRow"},
  {id:"textarea", g:"txt", n:"Text area", src:"GKAWMHCE", also:"TextView, multi-line text, RichEditBox, TextArea"},
  {id:"autocomplete", g:"txt", n:"Autocomplete", src:"AWMCE", also:"Combo box with entry, AutoSuggestBox, AutoComplete, Mentions"},
  {id:"tokenfield", g:"txt", n:"Token field", src:"AC", also:"Tag input, InputTag, multiselect with tokens"},
  {id:"otp", g:"txt", n:"Code entry", src:"AHC", also:"Digit entry, PIN, verification code, PatternLock"},
  {id:"editlabel", g:"txt", n:"Editable label", src:"GC", also:"Inline rename, EditableLabel, Typography editable"},
  {id:"upload", g:"txt", n:"File drop zone", src:"GWCE", also:"Upload, file uploader, drop target"},

  // Pickers
  {id:"date", g:"pick", n:"Date picker", src:"GKAWMHCE", also:"Calendar, CalendarDatePicker, CalendarView, DatePicker"},
  {id:"time", g:"pick", n:"Time picker", src:"KAWMHC", also:"TimePicker, clock dial, wheel"},
  {id:"color", g:"pick", n:"Colour picker", src:"GKAWHC", also:"Colour well, ColorDialogButton, ColorPicker"},
  {id:"fontpick", g:"pick", n:"Font picker", src:"GKA", also:"FontDialogButton", st:"sys", note:"GTK hands this to a system dialog. Taara styles only the button."},
  {id:"filepick", g:"pick", n:"File chooser", src:"GKAW", also:"FileChooser, open and save dialogs", st:"sys", note:"Flatpak apps use the file chooser portal, drawn by GNOME."},
  {id:"emoji", g:"pick", n:"Emoji picker", src:"GW", also:"GtkEmojiChooser"},
  {id:"wheel", g:"pick", n:"Wheel picker", src:"AHM", also:"Picker wheels, TextPicker, spinning lists"},

  // Navigation
  {id:"headerbar", g:"nav", n:"Header bar", src:"GKAWMHCE", also:"Title bar, toolbar, app bar, AdwHeaderBar, UI shell header"},
  {id:"sidebar", g:"nav", n:"Sidebar", src:"GKAWMHCE", also:"Navigation view, navigation drawer, navigation rail, SideBarContainer"},
  {id:"viewswitch", g:"nav", n:"View switcher", src:"GKAWMCE", also:"Pivot, SelectorBar, top tabs, AdwViewSwitcher"},
  {id:"tabbar", g:"nav", n:"Orbit bar", src:"GKAMH", also:"Bottom tab bar, Tab bar, navigation bar, AdwViewSwitcherBar"},
  {id:"tabs", g:"nav", n:"Document tabs", src:"GKAWCE", also:"AdwTabBar, TabView, browser-style tabs"},
  {id:"taboverview", g:"nav", n:"Tab overview", src:"GA", also:"AdwTabOverview, tab grid"},
  {id:"breadcrumb", g:"nav", n:"Breadcrumb", src:"KAWCE", also:"Path bar, path control, BreadcrumbBar"},
  {id:"backnav", g:"nav", n:"Back navigation", src:"GKAWMH", also:"Navigation view push and pop, back button, NavDestination"},
  {id:"pageind", g:"nav", n:"Page indicator", src:"GAWMH", also:"Carousel dots, page control, PipsPager"},
  {id:"pagination", g:"nav", n:"Pagination", src:"MCE", also:"Page numbers, Pagination"},
  {id:"steps", g:"nav", n:"Steps", src:"MCE", also:"Steps, progress indicator (Carbon), Stepper (wizard)"},
  {id:"menubar", g:"nav", n:"Menu bar", src:"GKAW", also:"PopoverMenuBar, MenuBar"},
  {id:"actionbar", g:"nav", n:"Action bar", src:"GKWM", also:"Command bar, bottom app bar, GtkActionBar"},
  {id:"alphaidx", g:"nav", n:"Alphabet index", src:"AH", also:"A to Z section index, AlphabetIndexer"},
  {id:"anchor", g:"nav", n:"Jump links", src:"C", also:"Anchor, on-this-page links, back to top"},

  // Menus and popups
  {id:"menu", g:"menu", n:"Menu", src:"GKAWMHCE", also:"Popover menu, context menu, MenuFlyout, Dropdown menu"},
  {id:"popover", g:"menu", n:"Popover", src:"GKAWMCE", also:"Flyout, Popup, toggletip"},
  {id:"tooltip", g:"menu", n:"Tooltip", src:"GKAWMCE", also:"Help tag, ToolTip"},
  {id:"selbar", g:"menu", n:"Selection toolbar", src:"AWM", also:"Edit menu, CommandBarFlyout, text selection toolbar"},
  {id:"tour", g:"menu", n:"Tip", src:"WC", also:"Teaching tip, Tour, coach mark, onboarding hint"},
  {id:"popconfirm", g:"menu", n:"Inline confirm", src:"C", also:"Popconfirm"},

  // Dialogs and windows
  {id:"window", g:"dlg", n:"Window frame", src:"GKAW", also:"Window corners, border, shadow, window buttons"},
  {id:"alert", g:"dlg", n:"Alert dialog", src:"GKAWMHCE", also:"AdwAlertDialog, ContentDialog, Modal confirm"},
  {id:"dialog", g:"dlg", n:"Dialog", src:"GKAWMHCE", also:"AdwDialog, sheet, Modal, CustomDialog"},
  {id:"bottomsheet", g:"dlg", n:"Bottom sheet", src:"GAMCH", also:"AdwBottomSheet, action sheet, Drawer (bottom)"},
  {id:"sidesheet", g:"dlg", n:"Side panel", src:"GAWMCE", also:"Drawer, side sheet, inspector panel, AdwOverlaySplitView"},
  {id:"prefs", g:"dlg", n:"Preferences window", src:"GKAW", also:"AdwPreferencesDialog, Settings"},
  {id:"about", g:"dlg", n:"About window", src:"GKAW", also:"AdwAboutDialog"},
  {id:"shortcuts", g:"dlg", n:"Shortcuts window", src:"GKW", also:"AdwShortcutsDialog, keyboard shortcuts"},
  {id:"result", g:"dlg", n:"Result page", src:"CE", also:"Success or failure page after a task (Ant Result)"},

  // Lists and collections
  {id:"rows", g:"list", n:"Grouped list", src:"GKAWMHCE", also:"Boxed list, AdwActionRow, list sections, Listy, structured list"},
  {id:"expander", g:"list", n:"Expander", src:"GKAWMCE", also:"Disclosure control, AdwExpanderRow, Collapse, Accordion"},
  {id:"grid", g:"list", n:"Grid view", src:"GKAWMHCE", also:"Collection, GridView, FlowBox, ItemsView, WaterFlow"},
  {id:"table", g:"list", n:"Table", src:"GKAWMCE", also:"ColumnView, TreeView, TableView, Data table"},
  {id:"tree", g:"list", n:"Tree", src:"GKAWCE", also:"Outline view, TreeView, Tree"},
  {id:"columns", g:"list", n:"Column browser", src:"A", also:"Column view, Miller columns"},
  {id:"descriptions", g:"list", n:"Details list", src:"AC", also:"Key-value list, Descriptions, property list, details pane"},
  {id:"timeline", g:"list", n:"Timeline list", src:"C", also:"Timeline, activity history"},
  {id:"swipe", g:"list", n:"Swipe actions", src:"AWMH", also:"Swipe to delete, swipe to archive"},
  {id:"queue", g:"list", n:"Queue", src:"AWMH", also:"Up next, play queue, playing next"},
  {id:"reorder", g:"list", n:"Drag to reorder", src:"GKAWMHCE", also:"Drag and drop, reorderable list, drag handle, sortable list"},
  {id:"refresh", g:"list", n:"Pull to refresh", src:"AWMH", also:"Refresh, RefreshContainer", st:"no", note:"Taara apps are desktop-first and refresh on their own."},

  // Layout and containers
  {id:"card", g:"lay", n:"Card", src:"GKAWMHCE", also:"Box, Frame, Tile, card"},
  {id:"split", g:"lay", n:"Split view", src:"GKAWMHCE", also:"AdwNavigationSplitView, Paned, TwoPaneView, Splitter"},
  {id:"carousel", g:"lay", n:"Carousel", src:"GAWMHC", also:"AdwCarousel, FlipView, Swiper"},
  {id:"separator", g:"lay", n:"Separator", src:"GKAWMHCE", also:"Divider, Blank"},
  {id:"scrollbar", g:"lay", n:"Scrollbar", src:"GKAWMH", also:"Overlay scrollbar, ScrollBar, annotated scrollbar"},
  {id:"lockup", g:"lay", n:"Media tile", src:"GAC", also:"Lockup, cover tile, image with caption"},
  {id:"masonry", g:"lay", n:"Mosaic", src:"HC", also:"WaterFlow, Masonry, waterfall grid"},
  {id:"watermark", g:"lay", n:"Watermark", src:"C", also:"Watermark", st:"no", note:"Not useful for Taara's personal apps."},

  // Status and feedback
  {id:"progress", g:"stat", n:"Progress bar", src:"GKAWMHCE", also:"ProgressBar, LinearProgress, Progress"},
  {id:"spinner", g:"stat", n:"Spinner", src:"GKAWMHCE", also:"AdwSpinner, ProgressRing, LoadingProgress, Spin"},
  {id:"levelbar", g:"stat", n:"Gauge", src:"GAHE", also:"LevelBar, gauge, DataPanel, meter"},
  {id:"toast", g:"stat", n:"Toast", src:"GKAMHC", also:"AdwToast, snackbar, Message, passive notification"},
  {id:"banner", g:"stat", n:"Banner", src:"GKWMCE", also:"AdwBanner, InfoBar, Alert, inline notification"},
  {id:"badge", g:"stat", n:"Badge", src:"KWMHCE", also:"InfoBadge, count, dot"},
  {id:"statuspage", g:"stat", n:"Empty state", src:"GKAMCE", also:"AdwStatusPage, Empty, placeholder message"},
  {id:"skeleton", g:"stat", n:"Skeleton", src:"MCE", also:"Loading placeholder, shimmer"},
  {id:"statistic", g:"stat", n:"Big number", src:"CE", also:"Statistic, Big number with label and change"},
  {id:"inlineload", g:"stat", n:"Inline loading", src:"E", also:"Loading state inside a button or row"},

  // Content and media
  {id:"avatar", g:"cont", n:"Avatar", src:"GKAWMCE", also:"AdwAvatar, PersonPicture"},
  {id:"image", g:"cont", n:"Image frame", src:"GKAWHC", also:"Picture, image view, Image"},
  {id:"shortcutlabel", g:"cont", n:"Keyboard key", src:"GKAW", also:"AdwShortcutLabel, accelerator label, kbd"},
  {id:"media", g:"cont", n:"Media controls", src:"GKAWH", also:"MediaControls, media playback, Video"},
  {id:"nowplaying", g:"cont", n:"Now playing", src:"AMH", also:"Full player, now playing screen, player view"},
  {id:"albumhead", g:"cont", n:"Album header", src:"AMH", also:"Collection header, artist header, playlist header"},
  {id:"playing", g:"cont", n:"Playing indicator", src:"AWMH", also:"Now playing marker, equaliser bars, sound bars"},
  {id:"lyrics", g:"cont", n:"Lyrics", src:"AMH", also:"Synced lyrics, time-synced lyrics, karaoke view, lyrics card"},
  {id:"chart", g:"cont", n:"Chart", src:"AWHC", also:"Charts, DataPanel"},
  {id:"code", g:"cont", n:"Code block", src:"KE", also:"Code snippet, monospace block"},
  {id:"qrcode", g:"cont", n:"QR code", src:"HC", also:"QRCode"},
  {id:"marquee", g:"cont", n:"Marquee", src:"H", also:"Scrolling text, Marquee for long titles"},
  {id:"web", g:"cont", n:"Web view", src:"GKAWH", also:"WebView, Web", st:"no", note:"Taara rule: no web views."},
  {id:"ink", g:"cont", n:"Drawing tools", src:"AWH", also:"Inking, PencilKit, Canvas toolbar"},

  // System surfaces (drawn by GNOME Shell or other parts of the OS)
  {id:"notify", g:"sys", n:"Notification", src:"GKAWMH", also:"GNotification, banner notification", st:"sys", note:"GNOME Shell draws it. Taara controls only the words, icon and buttons."},
  {id:"liveact", g:"sys", n:"Live activity", src:"AH", also:"Live Activities, Now Bar, Dynamic Island", note:"Shown outside the app window, such as in the GNOME top bar."},
  {id:"quicktile", g:"sys", n:"Quick settings tile", src:"AWMH", also:"Control Center control, quick settings", st:"sys", note:"Only through a GNOME Shell extension."},
  {id:"launcher", g:"sys", n:"Launcher actions", src:"GKAW", also:"Dock menu, jump list, desktop file actions", st:"sys", note:"GNOME draws them from the .desktop file."},
  {id:"searchprov", g:"sys", n:"System search results", src:"GKAW", also:"GNOME Shell search provider, Spotlight", st:"sys", note:"GNOME Shell draws them from the app's results."},
  {id:"widget", g:"sys", n:"Home screen widget", src:"AWMH", also:"Widgets, cards, service widgets", st:"no", note:"GNOME has no desktop widgets."},
  {id:"share", g:"sys", n:"Share sheet", src:"AWMH", also:"Activity view, share", st:"no", note:"Taara apps don't share to online services."}
];
window.SRC = {G:"GTK / libadwaita", K:"KDE", A:"Apple", W:"Windows", M:"Material", H:"HarmonyOS", C:"Ant / TDesign / Arco", E:"Carbon / Spectrum / Fiori"};
