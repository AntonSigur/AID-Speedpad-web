"use client";
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyDownloadCTA from "@/components/StickyDownloadCTA";
import Link from "next/link";

const featureGroups = [
  {
    title: "File Menu",
    features: [
      { name: "New / Open / Save", shortcut: "Ctrl+N/O/S", desc: "Standard file operations with fast memory-mapped I/O" },
      { name: "Quick File Compare", shortcut: "—", desc: "Compare current file (GREEN/YELLOW/RED verdict)" },
      { name: "Compare Two Files", shortcut: "—", desc: "Pick two files, compare with optional Diff View" },
      { name: "Save Workspace", shortcut: "Ctrl+Alt+S", desc: "Save session as .speedws JSON" },
      { name: "Open Workspace", shortcut: "Ctrl+Alt+O", desc: "Restore saved workspace session" },
      { name: "Save Filtered", shortcut: "—", desc: "Save currently filtered view to file" },
      { name: "Recent Files / Workspaces", shortcut: "—", desc: "Last 10 files and 8 workspaces (MRU)" },
    ],
  },
  {
    title: "Edit Menu",
    features: [
      { name: "Undo / Redo", shortcut: "Ctrl+Z/Y", desc: "500-level undo via piece table snapshots" },
      { name: "Find & Replace", shortcut: "Ctrl+F / Ctrl+H", desc: "Full regex support with live highlighting" },
      { name: "Cross-File Search", shortcut: "Ctrl+Shift+F", desc: "Parallel multi-threaded search across directories using all CPU cores" },
      { name: "Multi-File Search", shortcut: "Ctrl+Alt+F", desc: "Folder-first workflow: pick a directory, search all files with result navigation" },
      { name: "Diff View", shortcut: "Alt+D", desc: "Side-by-side comparison using Myers O(ND) algorithm" },
      { name: "Sort Lines", shortcut: "—", desc: "Ascending, descending, or case-insensitive sorting" },
      { name: "Deduplicate Lines", shortcut: "—", desc: "Remove duplicate lines instantly" },
      { name: "Clipboard Ring", shortcut: "Ctrl+Shift+B", desc: "Access clipboard history with multiple entries" },
      { name: "Diff with Clipboard", shortcut: "—", desc: "Compare selection against clipboard content" },
      { name: "Select Next Occurrence", shortcut: "Ctrl+D", desc: "Add next match to multi-cursor selections" },
      { name: "Add Cursor Above/Below", shortcut: "Ctrl+Alt+Up/Down", desc: "Insert extra cursors on adjacent lines" },
      { name: "Column/Block Select", shortcut: "Alt+Drag / Alt+Shift+Arrow", desc: "Rectangular block selection with multi-cursor cut/copy/paste" },
      { name: "Multi-Cursor Find+Replace", shortcut: "Ctrl+H", desc: "Replace operates across all cursor selections simultaneously" },
    ],
  },
  {
    title: "View Menu",
    features: [
      { name: "Tail Mode", shortcut: "Ctrl+Shift+T", desc: "Live-follow growing files like tail -f" },
      { name: "Reverse View", shortcut: "Ctrl+Shift+V", desc: "Display file bottom-to-top (reverse-tail: new lines at top)" },
      { name: "Reverse Tail", shortcut: "Ctrl+Alt+V", desc: "Combined reverse + tail mode in one shortcut, --reverse-tail CLI flag" },
      { name: "Minimap Sidebar", shortcut: "Ctrl+Alt+M", desc: "80px condensed overview with click-to-navigate, viewport indicator, bookmark markers" },
      { name: "Anomaly Highlighting", shortcut: "Ctrl+Shift+A", desc: "Detect timestamp gaps in logs (amber/red scrollbar marks)" },
      { name: "Tail Dashboard", shortcut: "Ctrl+Alt+T", desc: "Multi-file split-pane log monitor (up to 8 panes)" },
      { name: "File Histogram", shortcut: "Ctrl+Alt+H", desc: "Visual navigator for 100GB+ files (heatmap, click-to-jump)" },
      { name: "Multi-Log Unified View", shortcut: "Ctrl+Shift+M", desc: "Merge rotated log files into one chronological stream with file origin tracking" },
      { name: "Multi-Log Tail", shortcut: "—", desc: "Tail mode watches newest file in rotation, auto-refreshes unified view" },
      { name: "Multi-Log Compressed Files", shortcut: "—", desc: ".gz/.bz2/.zst decompression in unified view with auto-cleanup temp files" },
      { name: "Multi-Log Cross-File Search", shortcut: "Ctrl+Shift+F", desc: "Search across all files in unified multi-log view with file origin" },
      { name: "Anomaly Gutter Marks", shortcut: "—", desc: "Amber dots in gutter for anomaly lines, visible in normal and reverse view" },
      { name: "Log Rotation Detect", shortcut: "—", desc: "Auto-discovers 10 rotation patterns (.1/.2, .gz, .bz2, .zst, .xz, date-based, IIS, log4j)" },
      { name: "Timestamp Intelligence", shortcut: "Ctrl+Shift+A", desc: "Relative time (\"2m ago\"), line deltas (Δ+3.2s), auto timezone detection" },
      { name: "Time Range Summary", shortcut: "Ctrl+Shift+R (Time)", desc: "Total duration, busiest minute, largest gap analysis" },
      { name: "Log Correlation", shortcut: "Ctrl+Shift+E", desc: "Link related entries across up to 8 files with timestamp sync and ⛓ indicator" },
      { name: "Performance Dashboard", shortcut: "Status bar", desc: "Real-time metrics: file open time, search speed, memory usage (zero overhead when inactive)" },
      { name: "Ultra-Minimal Notifications", shortcut: "—", desc: "Status bar color dots for encoding, EOL, and reload events — no popups ever" },
      { name: "File Statistics", shortcut: "Ctrl+Shift+I", desc: "Show file size, line count, encoding info" },
      { name: "Time Browse", shortcut: "—", desc: "Scrub through log timestamps on a timeline" },
      { name: "Go to Time", shortcut: "Ctrl+T", desc: "Jump to specific timestamp in log" },
      { name: "Filter", shortcut: "Ctrl+L", desc: "Show only lines matching pattern" },
      { name: "CSV Mode", shortcut: "Ctrl+Shift+C (Lens)", desc: "Columnar table view with aligned columns" },
      { name: "Regex Highlight", shortcut: "Ctrl+Shift+H", desc: "Colorize text matching regex patterns" },
      { name: "Regex Builder", shortcut: "Ctrl+Shift+R", desc: "4-color regex panel with live preview" },
      { name: "Code Folding", shortcut: "Ctrl+Shift+[/]", desc: "Collapse and expand indented blocks" },
      { name: "Dark Mode", shortcut: "Ctrl+Shift+D", desc: "Toggle dark/light theme" },
      { name: "Direct2D Renderer", shortcut: "Ctrl+Alt+D", desc: "Toggle between GDI (classic) and Direct2D hardware-accelerated rendering at runtime" },
      { name: "D3D Benchmark", shortcut: "—", desc: "Built-in GDI vs Direct2D real-time rendering performance comparison" },
    ],
  },
  {
    title: "Tools",
    features: [
      { name: "JSON Format / Minify", shortcut: "—", desc: "Pretty-print or compress JSON" },
      { name: "Base64 Encode/Decode", shortcut: "—", desc: "Convert to/from Base64" },
      { name: "URL Encode/Decode", shortcut: "—", desc: "Percent-encode/decode URL-unsafe characters" },
      { name: "Hash Calculator", shortcut: "—", desc: "MD5, SHA-1, SHA-256 for selection or entire file (zero-copy)" },
      { name: "Encoding Converter", shortcut: "—", desc: "UTF-8, UTF-16 LE/BE, ASCII — convert or reinterpret" },
      { name: "Eval Expression", shortcut: "Ctrl+=", desc: "Calculate math expression in selection" },
      { name: "Text Transforms", shortcut: "—", desc: "Uppercase, lowercase, title case, ROT13, Morse, Pig Latin, and more" },
      { name: "Command Palette", shortcut: "Ctrl+Shift+P", desc: "Fuzzy-search all 91 commands with role-based filtering" },
      { name: "Typing Challenge", shortcut: "—", desc: "Interactive typing speed test with WPM, accuracy, persistent high scores, share to clipboard" },
      { name: "File Archaeology", shortcut: "—", desc: "Show file metadata, timestamps, and hashes" },
      { name: "Arkanoid Game", shortcut: "—", desc: "Built-in arcade game DLL — break bricks between debugging sessions" },
      { name: "Navigate Menu", shortcut: "—", desc: "Centralized toolbar access to Find, GoTo, Bookmarks, Compare, and Diff (MIA-01)" },
    ],
  },
  {
    title: "Lens Plugins",
    features: [
      { name: "CSV/TSV Lens", shortcut: "120KB", desc: "Auto-triggers on .csv/.tsv files, columnar view with separator detection" },
      { name: "JSON Navigator", shortcut: "126KB", desc: "Auto-triggers on .json/.jsonl, tree navigation" },
      { name: "Log Navigator", shortcut: "135KB", desc: "Auto-detects Apache/nginx/syslog/IIS/JSONL/log4j patterns" },
      { name: "XML/YAML Lens", shortcut: "129KB", desc: "Auto-triggers on .xml/.yaml/.yml/.config/.csproj/.svg" },
      { name: "Frequency Analyzer", shortcut: "171KB", desc: "Detect IP, Email, URL, UUID, Timestamp, Error patterns" },
      { name: "Compressed Files", shortcut: "125KB", desc: "Open .gz/.bz2/.zst files directly (magic byte detection)" },
      { name: "Solitaire 🐜", shortcut: "154KB", desc: "Ctrl+Shift+F12 — Classic card game easter egg" },
    ],
  },
];

const comparison = [
  { feature: "EXE Size", sp: "843 KB", npp: "14 MB", vsc: "400 MB", hxd: "3.5 MB" },
  { feature: "4GB File Open Time", sp: "< 2s", npp: "❌ Crashes", vsc: "❌ Refuses", hxd: "~8s" },
  { feature: "RAM on 4GB File", sp: "< 100 MB", npp: "❌", vsc: "❌", hxd: "~200 MB" },
  { feature: "Startup Time", sp: "< 50ms", npp: "~1.5s", vsc: "~3s", hxd: "~500ms" },
  { feature: "Multi-Cursor", sp: "✅ Full", npp: "✅ Plugin", vsc: "✅ Built-in", hxd: "❌" },
  { feature: "Multi-Log Merge", sp: "✅ + .gz/.bz2/.zst", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Tail Mode", sp: "✅", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Pipe / Stdin", sp: "✅", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Cross-File Search", sp: "✅ Parallel", npp: "✅ Single-thread", vsc: "✅ Indexed", hxd: "❌" },
  { feature: "Diff View", sp: "✅ Built-in", npp: "Plugin", vsc: "✅ Built-in", hxd: "✅ Hex diff" },
  { feature: "Reverse View", sp: "✅ + Tail", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Anomaly Detection", sp: "✅", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Log Navigation", sp: "✅ 6 formats", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Max File Size", sp: "100GB+", npp: "~2GB", vsc: "~2GB", hxd: "~8GB" },
  { feature: "Log Rotation Detect", sp: "10 patterns", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Search Threads", sp: "All cores", npp: "1", vsc: "1", hxd: "1" },
  { feature: "Minimap", sp: "✅ Built-in", npp: "❌", vsc: "✅ Built-in", hxd: "❌" },
  { feature: "Log Correlation", sp: "✅ Cross-file", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Timestamp Intel", sp: "✅ Auto-detect", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Perf Dashboard", sp: "✅ Real-time", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "CSV Mode", sp: "✅", npp: "❌", vsc: "Plugin", hxd: "❌" },
  { feature: "Compressed Files", sp: "✅ .gz/.bz2/.zst", npp: "❌", vsc: "❌", hxd: "❌" },
  { feature: "Command Palette", sp: "✅ Role-based", npp: "❌", vsc: "✅", hxd: "❌" },
  { feature: "Dependencies", sp: "Zero", npp: "Scintilla", vsc: "Electron/Node.js", hxd: "Delphi RT" },
];

const uniqueFeatures = [
  "Reverse View & Reverse Tail — read files bottom-to-top, new lines appear at top",
  "Tail Dashboard — monitor up to 8 log files simultaneously in split panes",
  "Anomaly Highlighting — auto-detect timestamp gaps in logs with scrollbar markers",
  "File Histogram — visual heatmap navigator for 100GB+ files with click-to-jump",
  "Time Browse — scrub through log files on a visual timestamp timeline",
  "Multi-Log Unified View — merge rotated log files into one chronological timeline with file origin tracking",
  "Multi-Log Compressed Search — search across .gz/.bz2/.zst compressed log files without manual decompression",
  "Pipe/Stdin support — pipe any command directly into the editor (dir | speedpad)",
  "6 DLL-based Lens Plugins — file-type-specific features loaded on demand",
  "Frequency Analyzer — detect IP, email, URL, UUID, timestamp, error patterns",
  "Role-based Command Palette — filter commands by @dev, @ops, @data, @writer, @admin",
  "Compressed file editing — open .gz, .bz2, .zst files directly",
  "Quick File Compare — instant GREEN/YELLOW/RED file comparison verdict",
  "Save Filtered View — export only the lines matching your current filter",
  "Diff with Clipboard — compare selected text against clipboard content",
  "File Archaeology — inspect file metadata, timestamps, and hashes",
  "Clipboard Ring — access multiple clipboard entries, not just the last one",
  "Typing Challenge — built-in typing speed game with persistent high scores and share-to-clipboard",
  "Solitaire 🐜 — classic card game easter egg (Ctrl+Shift+F12)",
  "100GB+ File Support — sparse sampling reads only 2-4% of the file, other editors crash or refuse",
  "Cake Slice Navigation — Ctrl+PgUp/PgDn jumps between probes in giant files, drag-to-scrub the File Histogram",
  "Log Rotation Detection — auto-discovers 10 rotation patterns (numeric, .gz, .bz2, .zst, .xz, date-based, IIS, log4j/NLog)",
  "TinyRegex NFA Engine — custom regex engine replaces std::regex, guarantees O(nm) complexity, immune to ReDoS attacks",
  "Background Line Index — .spidx sidecar files for instant GoToLine on 4GB+ files (no waiting for full scan)",
  "Ultra-Minimal Notifications — status bar color dots for encoding, EOL, and reload events (no popups ever)",
  "Minimap Sidebar — Ctrl+Alt+M condensed document overview with click-to-navigate, viewport indicator, bookmark markers",
  "Performance Dashboard — real-time status bar metrics: file open time, search speed, memory usage (zero overhead when inactive)",
  "Timestamp Intelligence — relative time display (\"2m ago\"), line deltas (Δ+3.2s), auto timezone detection, time range summaries",
  "Log Correlation Engine — Ctrl+Shift+E links related entries across up to 8 files with timestamp sync and timeline window",
  "Direct2D Renderer — Ctrl+Alt+D toggles between GDI (classic) and Direct2D hardware-accelerated rendering with built-in benchmark",
  "Navigate Menu — centralized MIA-01 toolbar access to Find, GoTo, Bookmarks, Compare, and Diff in one place",
  "Arkanoid Game — built-in arcade game loaded as a DLL easter egg alongside Solitaire",
  "Snake Game — 🐍 second arcade easter egg (Ctrl+Shift+F10), DLL-loaded on demand",
  "SpeedHexPad — standalone hex editor (SpeedHexPad.exe) or built into SpeedPad via Ctrl+Alt+H",
  "Column/Block Selection — Alt+Drag + Alt+Shift+Arrows for rectangular text selection with multi-cursor editing",
  "F64 Binary Inspector — select hex bytes to interpret as int8/16/32/64, float, double, and strings",
  "Structure Templates — JSON-based binary format overlays for PE, ELF, PNG, ZIP headers with cursor-follows-field",
  "Data Bookmarks — mark, navigate, and serialize hex positions for quick offset navigation",
  "Multi-File Search — Ctrl+Alt+F opens folder picker then searches all files with parallel threading and result navigation",
  "HexCompare — F8 byte-level binary file diff with side-by-side view and F7/Shift+F7 difference navigation",
  "Severity Coloring — automatic ERROR/WARN/INFO line highlighting for instant log-level triage",
  "Pattern Timeline — Ctrl+Shift+T frequency visualization with click-to-jump for event pattern detection",
  "Auto-Correlator — Ctrl+Shift+K automatic event sequence detection across log files",
  "Build Output Parser — F4/Shift+F4 MSVC/GCC/Clang error navigation directly from build logs",
  "Background Indexing — .spidx sidecar files for instant GoToLine in large files with time-budget loading",
  "Rogue DLL — Ctrl+Shift+F9 ASCII dungeon explorer game embedded as a DLL plugin",
  "Session Extraction — cursor save/restore, auto-save, and full session recovery on restart",
  "C&C Strategy Game — real-time strategy mini-game, now rebranded as SpeedStrategy with standalone .exe",
  "SSH Remote Edit — sftp:// URI with SSH auth dialog, Phase 2 adds write-back and credential caching",
  "File Weather Report — Ctrl+Shift+W file health dashboard with complexity, encoding, and anomaly scores",
  "Clipboard Intelligence — 10 format detectors auto-identify clipboard content type (JSON, XML, SQL, CSV, base64, hex, URL, path, regex, timestamp)",
  "Universal Encoding — open AND losslessly save the full Notepad/Vim/Notepad++ codepage set with byte-identical round-trip and a Notepad++-style grouped encoding picker",
];

// v2.76.0 Universal Encoding — shipped encoding set, grouped Notepad++-style
const encodingGroups: { group: string; encodings: string }[] = [
  { group: "Western", encodings: "Windows-1252, ISO-8859-1, ISO-8859-15" },
  { group: "Central European", encodings: "Windows-1250, ISO-8859-2" },
  { group: "Cyrillic", encodings: "Windows-1251, KOI8-R, OEM-866, ISO-8859-5" },
  { group: "Baltic", encodings: "Windows-1257" },
  { group: "Greek", encodings: "Windows-1253" },
  { group: "Turkish", encodings: "Windows-1254" },
  { group: "Hebrew", encodings: "Windows-1255" },
  { group: "Arabic", encodings: "Windows-1256" },
  { group: "Thai", encodings: "874" },
  { group: "Vietnamese", encodings: "Windows-1258" },
  { group: "CJK", encodings: "Shift-JIS (932), GBK (936), GB18030 (54936), Big5 (950), EUC-KR (949)" },
  { group: "DOS/OEM", encodings: "437, 850" },
  { group: "Mac", encodings: "Mac Roman" },
  { group: "Unicode", encodings: "UTF-8 (BOM/no-BOM), UTF-16 LE/BE (BOM/no-BOM), UTF-32 LE/BE (BOM/no-BOM, true decode)" },
];

export default function FeaturesPage() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Navbar />

      {/* Hero */}
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 }, pb: 4, textAlign: "center" }}>
        <Chip label="180+ features" color="primary" variant="outlined" sx={{ mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: { xs: "2.2rem", md: "3.5rem" }, mb: 2 }}>
          Every Feature in SpeedPad
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: "auto" }}>
          A comprehensive text editor in 843KB — with zero external dependencies, 6 lens plugins, and 110 commands.
        </Typography>
      </Container>

      {/* Universal Encoding — v2.76.0 */}
      <Box sx={{ py: { xs: 4, md: 8 }, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Chip label="New in v2.76.0" sx={{ mb: 2, bgcolor: "rgba(0,120,212,0.15)", color: "#0078D4", borderColor: "#0078D4", fontWeight: 600 }} variant="outlined" />
            <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 1 }}>
              Universal Encoding — open any language, save losslessly
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720, mx: "auto" }}>
              SpeedPad now opens <strong>and losslessly saves</strong> the full Notepad / Vim / Notepad++ encoding
              set. Every round-trip is <strong>byte-identical</strong> — no data loss, no silent re-mapping — and a
              Notepad++-style grouped encoding picker lets you choose the exact codepage in one click.
            </Typography>
          </Box>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            {[
              {
                label: "Lossless Round-Trip",
                desc: "Open a file in any supported codepage, edit it, and save — the bytes you didn't touch come back byte-identical. No data loss.",
                color: "#0078D4",
              },
              {
                label: "Save in Any Codepage",
                desc: "Not just decode — SpeedPad writes back the full Notepad/Vim/Notepad++ encoding set, including DOS/OEM and legacy single-byte pages.",
                color: "#4CAF50",
              },
              {
                label: "Notepad++-Style Picker",
                desc: "A grouped encoding menu — Western, Cyrillic, CJK, Unicode, and more — mirrors the Notepad++ layout you already know.",
                color: "#FF9800",
              },
            ].map((f) => (
              <Grid key={f.label} size={{ xs: 12, sm: 4 }}>
                <Paper sx={{ p: 3, bgcolor: "background.paper", height: "100%", borderLeft: `3px solid ${f.color}` }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: f.color }}>{f.label}</Typography>
                  <Typography variant="body2" color="text.secondary">{f.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, textAlign: "center" }}>
            Supported Encodings
          </Typography>
          <TableContainer component={Paper} elevation={0} sx={{ bgcolor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, width: "28%" }}>Group</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Encodings</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {encodingGroups.map((row) => (
                  <TableRow key={row.group} sx={{ "&:last-child td": { borderBottom: 0 } }}>
                    <TableCell sx={{ color: "primary.light", fontWeight: 600 }}>{row.group}</TableCell>
                    <TableCell sx={{ color: "text.secondary", fontFamily: "monospace", fontSize: "0.8rem" }}>{row.encodings}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2, textAlign: "center" }}>
            Unicode includes UTF-8, UTF-16 LE/BE, and UTF-32 LE/BE — each with and without BOM, with true UTF-32 decode.
          </Typography>
        </Container>
      </Box>

      {/* Ops Critical — F60/F61/F63 Trio */}
      <Box sx={{ bgcolor: "background.paper", py: { xs: 4, md: 8 } }}>
        <Container maxWidth="md">
          <Chip label="Ops Critical" color="error" variant="outlined" sx={{ mb: 2 }} />
          <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 1, textAlign: "center" }}>
            Log Analysis Powerhouse
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            No other editor under 1MB has these three capabilities. They replace heavyweight observability stacks for incident triage.
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {[
              {
                label: "F61 — Timestamp Intelligence",
                pain: "Logs use different timestamp formats. Finding time gaps means mental math.",
                capability: "Auto-detects 15+ timestamp formats. Shows relative time (\"2m ago\"), line deltas (Δ+3.2s), auto timezone detection, and time range summaries.",
                outcome: "Spot production anomalies in seconds, not minutes.",
                shortcut: "Ctrl+Shift+A",
              },
              {
                label: "F60 — Log Correlation Engine",
                pain: "Related events are scattered across multiple log files. Copy-pasting timestamps between tabs is slow.",
                capability: "Links entries across up to 8 files by timestamp. Clickable ⛓ indicators jump between correlated events.",
                outcome: "Find root causes across services without Splunk or Datadog.",
                shortcut: "Ctrl+Shift+C (View)",
              },
              {
                label: "F63 — Performance Dashboard",
                pain: "No visibility into editor performance when working with large files.",
                capability: "Real-time status bar metrics: file open time, search speed, memory usage, FPS. Zero overhead when inactive.",
                outcome: "Confidence that your 10GB log file isn't eating all your RAM.",
                shortcut: "Built-in panel",
              },
            ].map((f) => (
              <Paper key={f.label} elevation={0} sx={{ p: 3, bgcolor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5, flexWrap: "wrap", gap: 1 }}>
                  <Typography variant="h6" sx={{ color: "primary.light" }}>{f.label}</Typography>
                  <Chip label={f.shortcut} size="small" variant="outlined" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  <strong>Pain:</strong> {f.pain}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  <strong>Capability:</strong> {f.capability}
                </Typography>
                <Typography variant="body2" sx={{ color: "#4CAF50" }}>
                  <strong>Outcome:</strong> {f.outcome}
                </Typography>
              </Paper>
            ))}
          </Box>
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Button variant="outlined" component={Link} href="/incident-playbook" sx={{ textTransform: "none", fontWeight: 700, borderColor: "#F44336", color: "#F44336", mr: 2 }}>
              See Incident Playbook →
            </Button>
            <Button variant="outlined" component={Link} href="/command-explorer" sx={{ textTransform: "none", fontWeight: 700, borderColor: "#00BCD4", color: "#00BCD4", mr: 2 }}>
              Explore All Commands →
            </Button>
            <Button variant="outlined" component={Link} href="/lenses" sx={{ textTransform: "none", fontWeight: 700, borderColor: "#9C27B0", color: "#9C27B0" }}>
              Lens Plugins →
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Phase 4 Intelligence Suite */}
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container maxWidth="md">
          <Chip label="Phase 4 Complete" sx={{ mb: 2, bgcolor: "rgba(76,175,80,0.15)", color: "#66BB6A", borderColor: "#4CAF50", fontWeight: 600 }} variant="outlined" />
          <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 1, textAlign: "center" }}>
            Log Intelligence Suite
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            Five features that turn SpeedPad into a log analysis platform — no plugins, no cloud, no subscriptions.
          </Typography>
          <Grid container spacing={3}>
            {[
              {
                feature: "F65",
                name: "Multi-File Search",
                shortcut: "Ctrl+Alt+F",
                desc: "Search across entire directories with parallel threading. Pick a folder, find matches, navigate results — all in the editor.",
                color: "#2196F3",
              },
              {
                feature: "F66",
                name: "Pattern Timeline",
                shortcut: "Ctrl+Shift+T",
                desc: "Visualize event frequencies over time. Click any bar to jump directly to that occurrence. Instantly spot traffic spikes, error bursts, and quiet periods.",
                color: "#FF9800",
              },
              {
                feature: "F67",
                name: "Auto-Correlator",
                shortcut: "Ctrl+Shift+K",
                desc: "Automatically detect event sequences in log files. Find cause-effect chains without writing regex or knowing the log format.",
                color: "#9C27B0",
              },
              {
                feature: "F68",
                name: "Severity Coloring",
                shortcut: "Auto",
                desc: "ERROR lines in red, WARN in yellow, INFO in blue — applied instantly on file open. No configuration needed. Works with syslog, Apache, nginx, and IIS formats.",
                color: "#F44336",
              },
              {
                feature: "F69",
                name: "Build Output Parser",
                shortcut: "F4 / Shift+F4",
                desc: "Navigate MSVC, GCC, and Clang compiler errors directly from build output. F4 jumps to the next error, Shift+F4 goes back.",
                color: "#00BCD4",
              },
            ].map((item) => (
              <Grid key={item.feature} size={{ xs: 12, sm: 6 }}>
                <Paper sx={{ p: 3, bgcolor: "background.paper", height: "100%", borderLeft: `3px solid ${item.color}` }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                    <Chip label={item.feature} size="small" sx={{ bgcolor: `${item.color}22`, color: item.color, fontWeight: 700 }} />
                    <Chip label={item.shortcut} size="small" variant="outlined" sx={{ color: "text.secondary", borderColor: "rgba(255,255,255,0.15)" }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              All five features work together — search across files, visualize patterns, correlate events, highlight severity, and navigate build errors. All in an 843KB editor with zero dependencies.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* SSH Remote Edit Showcase */}
      <Box sx={{ bgcolor: "background.paper", py: { xs: 4, md: 8 } }}>
        <Container maxWidth="md">
          <Chip label="Phase 5 — Remote" sx={{ mb: 2, bgcolor: "rgba(33,150,243,0.15)", color: "#64B5F6", borderColor: "#2196F3", fontWeight: 600 }} variant="outlined" />
          <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 1, textAlign: "center" }}>
            SSH Remote Edit
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            Open and edit files on remote servers directly — no mount, no copy, no terminal window dance.
          </Typography>
          <Grid container spacing={3}>
            {[
              {
                label: "sftp:// URIs",
                desc: "Open any file with sftp://user@host/path — SpeedPad handles authentication, transport, and rendering seamlessly.",
                color: "#2196F3",
              },
              {
                label: "Read & Write",
                desc: "Phase 2 complete: full read/write access with credential caching and connection pooling. Edit remote files and save back over SFTP.",
                color: "#4CAF50",
              },
              {
                label: "843KB — Everything Built In",
                desc: "Full SFTP client embedded in the same 843KB executable. No libssh dependency. No runtime downloads.",
                color: "#FF9800",
              },
              {
                label: "Credential Cache",
                desc: "SSH credentials cached securely in memory. Connect once, open multiple files without re-authenticating. Connection pooling for performance.",
                color: "#9C27B0",
              },
            ].map((item, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6 }}>
                <Paper sx={{ p: 3, bgcolor: "#0F2035", height: "100%", borderLeft: `3px solid ${item.color}` }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: item.color }}>{item.label}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Usage: <code style={{ color: "#64B5F6" }}>speedpad sftp://user@server/var/log/syslog</code> — opens the remote file instantly.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* File Weather Report Highlight */}
      <Box sx={{ py: { xs: 4, md: 6 } }}>
        <Container maxWidth="md">
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "background.paper", borderLeft: "4px solid #00BCD4", height: "100%" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2, flexWrap: "wrap" }}>
                  <Chip label="F74" size="small" sx={{ bgcolor: "rgba(0,188,212,0.15)", color: "#00BCD4", fontWeight: 700 }} />
                  <Chip label="Ctrl+Shift+W" size="small" variant="outlined" sx={{ color: "text.secondary", borderColor: "rgba(255,255,255,0.15)" }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  File Weather Report 🌤️
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Instant file health dashboard. Complexity score, encoding analysis, anomaly detection, line length distribution — understand any file before diving in.
                </Typography>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "background.paper", borderLeft: "4px solid #FF9800", height: "100%" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2, flexWrap: "wrap" }}>
                  <Chip label="F76" size="small" sx={{ bgcolor: "rgba(255,152,0,0.15)", color: "#FF9800", fontWeight: 700 }} />
                  <Chip label="Auto on Paste" size="small" variant="outlined" sx={{ color: "text.secondary", borderColor: "rgba(255,255,255,0.15)" }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  Clipboard Intelligence 📋
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  10 format detectors auto-identify clipboard content: JSON, XML, SQL, CSV, base64, hex dump, URL, file path, regex, and timestamps. Paste smarter, not harder.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 55 Unique Features */}
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 1, textAlign: "center" }}>
            55 Things Only SpeedPad Can Do
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            Features you won&apos;t find in any other text editor — 55 and counting
          </Typography>
          <Box component="ol" sx={{ pl: 3 }}>
            {uniqueFeatures.map((f, i) => (
              <Typography component="li" key={i} variant="body1" sx={{ mb: 1.5, color: "text.secondary", "&::marker": { color: "primary.main", fontWeight: 700 } }}>
                <Box component="span" sx={{ color: "text.primary", fontWeight: 600 }}>
                  {f.split("—")[0]}
                </Box>
                {f.includes("—") ? `—${f.split("—").slice(1).join("—")}` : ""}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Feature Categories */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 4, textAlign: "center" }}>
          Complete Feature List
        </Typography>
        {featureGroups.map((group) => (
          <Accordion
            key={group.title}
            defaultExpanded={group.title === "View Menu"}
            sx={{ bgcolor: "background.paper", border: "1px solid rgba(255,255,255,0.06)", mb: 1, "&:before": { display: "none" } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6" component="div">
                {group.title}
                <Chip label={group.features.length} size="small" sx={{ ml: 1.5, height: 22 }} />
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, width: "25%" }}>Feature</TableCell>
                      <TableCell sx={{ fontWeight: 700, width: "15%" }}>
                        {group.title === "Lens Plugins" ? "Size" : "Shortcut"}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {group.features.map((f) => (
                      <TableRow key={f.name} sx={{ "&:last-child td": { borderBottom: 0 } }}>
                        <TableCell sx={{ color: "primary.light", fontWeight: 500 }}>{f.name}</TableCell>
                        <TableCell>
                          <Chip label={f.shortcut} size="small" variant="outlined" sx={{ fontFamily: "monospace", fontSize: "0.75rem" }} />
                        </TableCell>
                        <TableCell sx={{ color: "text.secondary" }}>{f.desc}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>

      {/* Comparison Table */}
      <Box sx={{ bgcolor: "background.paper", py: { xs: 4, md: 8 } }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 1, textAlign: "center" }}>
            SpeedPad vs The Competition
          </Typography>
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            Feature-by-feature comparison with popular editors
          </Typography>
          <TableContainer component={Paper} elevation={0} sx={{ bgcolor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Feature</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700, color: "primary.light" }}>SpeedPad</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Notepad++</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>VS Code</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>HxD</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {comparison.map((row) => (
                  <TableRow key={row.feature} sx={{ "&:last-child td": { borderBottom: 0 } }}>
                    <TableCell>{row.feature}</TableCell>
                    <TableCell align="center" sx={{ color: "primary.light", fontWeight: 600 }}>{row.sp}</TableCell>
                    <TableCell align="center">{row.npp}</TableCell>
                    <TableCell align="center">{row.vsc}</TableCell>
                    <TableCell align="center">{row.hxd}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      {/* Performance */}
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 }, textAlign: "center" }}>
        <Typography variant="h2" sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" }, mb: 4 }}>
          Performance Guarantees
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: 3 }}>
          {[
            { metric: "< 50ms", label: "Startup time" },
            { metric: "< 2s", label: "Open 4GB file" },
            { metric: "< 100MB", label: "RAM for 4GB file" },
            { metric: "60 fps", label: "Scroll rendering" },
            { metric: "64 MB", label: "Mapped view window" },
            { metric: "< 1s", label: "Tail mode latency" },
          ].map((p) => (
            <Box key={p.label} sx={{ p: 3, borderRadius: 2, bgcolor: "background.paper", border: "1px solid rgba(255,255,255,0.06)" }}>
              <Typography variant="h4" color="primary.light" fontWeight={800}>
                {p.metric}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {p.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Cross-Links */}
      <Box sx={{ py: 4, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Want to go deeper?
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button variant="text" component={Link} href="/hex-editor" sx={{ color: "#00BCD4" }}>
              SpeedHexPad →
            </Button>
            <Button variant="text" component={Link} href="/use-cases" sx={{ color: "#00BCD4" }}>
              Real-World Use Cases →
            </Button>
            <Button variant="text" component={Link} href="/benchmarks" sx={{ color: "#00BCD4" }}>
              Benchmarks →
            </Button>
            <Button variant="text" component={Link} href="/how-it-works" sx={{ color: "#00BCD4" }}>
              How It Works →
            </Button>
          </Box>
        </Container>
      </Box>

      <StickyDownloadCTA />
      <Footer />
    </Box>
  );
}
