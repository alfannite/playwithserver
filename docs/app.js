const GITHUB_TREE_BASE = 'https://github.com/alfannite/playwithserver/blob/main/';
const STORAGE_KEYS = {
  targetOs: 'pws_target_os',
  folderPath: 'pws_folder_path',
  macosFallback: 'pws_macos_fallback',
  theme: 'pws_theme',
};

const state = {
  entries: [],
  filtered: [],
  activeOsFilter: 'all',
  familyFilter: 'all',
  formatFilter: 'all',
  searchQuery: '',
  targetOs: detectInitialOs(),
  macosFallback: localStorage.getItem(STORAGE_KEYS.macosFallback) !== 'false',
  folderPath: localStorage.getItem(STORAGE_KEYS.folderPath) || '',
  dirHandle: null,
  companionOnline: false,
  selectedEntry: null,
  activeAbort: null,
  lastDialogEntry: null,
};

const copyTimers = new WeakMap();
let lastLiveMessage = '';

const dom = {
  companionBadge: document.getElementById('companion-badge'),
  companionHelpBtn: document.getElementById('companion-help-btn'),
  companionDialog: document.getElementById('companion-dialog'),
  closeCompanionDialog: document.getElementById('close-companion-dialog'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  osButtons: [...document.querySelectorAll('.os-target-btn')],
  pickFolderBtn: document.getElementById('pick-folder-btn'),
  folderPathInput: document.getElementById('folder-path-input'),
  resetFolderBtn: document.getElementById('reset-folder-btn'),
  searchInput: document.getElementById('search-input'),
  familySelect: document.getElementById('family-select'),
  formatSelect: document.getElementById('format-select'),
  macosFallbackToggle: document.getElementById('macos-fallback-toggle'),
  tablist: document.getElementById('os-tablist'),
  tabs: [...document.querySelectorAll('.tab-btn')],
  previewLabel: document.getElementById('preview-label'),
  folderActiveLabel: document.getElementById('folder-active-label'),
  previewCommand: document.getElementById('preview-command'),
  transferBar: document.getElementById('transfer-bar'),
  transferTitle: document.getElementById('transfer-title'),
  transferProgress: document.getElementById('transfer-progress'),
  transferDetail: document.getElementById('transfer-detail'),
  cancelTransferBtn: document.getElementById('cancel-transfer-btn'),
  globalLive: document.getElementById('global-live'),
  visibleCount: document.getElementById('visible-count'),
  tbody: document.getElementById('catalog-tbody'),
  emptyState: document.getElementById('empty-state'),
  corsDialog: document.getElementById('cors-fallback-dialog'),
  closeCorsDialog: document.getElementById('close-cors-dialog'),
  corsDialogDesc: document.getElementById('cors-dialog-desc'),
  corsDialogCmd: document.getElementById('cors-dialog-cmd'),
  corsDirectLink: document.getElementById('cors-direct-link'),
  downloadHelperBtn: document.getElementById('download-helper-script-btn'),
};

function detectInitialOs() {
  const saved = localStorage.getItem(STORAGE_KEYS.targetOs);
  if (saved === 'linux' || saved === 'macos' || saved === 'windows') {
    return saved;
  }
  const ua = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent).toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'macos';
  return 'linux';
}

function announceGlobal(text) {
  let msg = text;
  if (msg === lastLiveMessage) {
    msg += '\u00A0';
  }
  lastLiveMessage = msg;
  dom.globalLive.textContent = '';
  requestAnimationFrame(() => {
    dom.globalLive.textContent = msg;
  });
}

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function reportCopy(button, ok, label = 'Copied') {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  let message = ok ? label : 'Copy failed';
  if (message === lastLiveMessage) {
    message += '\u00A0';
  }
  lastLiveMessage = message;
  if (tip) {
    tip.textContent = '';
  }
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    if (tip) tip.textContent = message;
  });
  copyTimers.set(button, setTimeout(() => {
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    if (tip) tip.textContent = '';
  }, 2000));
}

async function copyStringWithFeedback(button, text, successLabel = 'Copied') {
  if (!text) return;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!legacyCopy(text)) {
      throw new Error('Clipboard unavailable');
    }
    reportCopy(button, true, successLabel);
  } catch {
    if (legacyCopy(text)) {
      reportCopy(button, true, successLabel);
    } else {
      reportCopy(button, false);
    }
  }
}

function posixQuote(value) {
  return `'${String(value).replace(/'/g, `'"'"'`)}'`;
}

function psSingleQuote(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function resolveTerminalDir() {
  const manual = state.folderPath.trim();
  if (manual) return manual;
  return '';
}

function joinPosix(dir, filename) {
  if (!dir) return filename;
  const clean = dir.replace(/\/+$/, '');
  return `${clean}/${filename}`;
}

export function buildTerminalCommand(entry, os = state.targetOs) {
  if (!entry) return '';

  if (!entry.directDownload) {
    if (entry.id === 'macos-tart-sequoia') {
      return 'tart clone ghcr.io/cirruslabs/macos-sequoia-base:latest sequoia-base';
    }
    return `# Official portal requires interactive browser/login: ${entry.url}`;
  }

  const dir = resolveTerminalDir();
  const safeFile = entry.filename;
  const safeUrl = entry.url;

  if (os === 'linux') {
    if (dir) {
      const target = joinPosix(dir, safeFile);
      return `mkdir -p ${posixQuote(dir)} && wget -c -O ${posixQuote(target)} ${posixQuote(safeUrl)}`;
    }
    return `wget -c -O ${posixQuote(safeFile)} ${posixQuote(safeUrl)}`;
  }

  if (os === 'macos') {
    const dest = dir ? joinPosix(dir, safeFile) : safeFile;
    const prefix = dir ? `mkdir -p ${posixQuote(dir)} && ` : '';
    const wgetCmd = `wget -c -O ${posixQuote(dest)} ${posixQuote(safeUrl)}`;
    if (!state.macosFallback) {
      return `${prefix}${wgetCmd}`;
    }
    const curlCmd = `curl -fL -C - -o ${posixQuote(dest)} ${posixQuote(safeUrl)}`;
    return `${prefix}(command -v wget >/dev/null 2>&1 && ${wgetCmd} || ${curlCmd})`;
  }

  // Windows: Zero-$ syntax runs identically inside cmd.exe, powershell.exe (Win 7 PS 2.0 to 5.1), and pwsh (PS 7+).
  const folderSnippet = dir
    ? `New-Item -ItemType Directory -Force -Path ${psSingleQuote(dir)}|Out-Null;Set-Location -LiteralPath ${psSingleQuote(dir)};`
    : '';
  const inner = `${folderSnippet}try{[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType](3072)}catch{};if(Get-Command curl.exe -ErrorAction 0){curl.exe -fL -C - -o ${psSingleQuote(safeFile)} ${psSingleQuote(safeUrl)}}else{(New-Object Net.WebClient).DownloadFile(${psSingleQuote(safeUrl)},(Join-Path (Get-Location) ${psSingleQuote(safeFile)}))}`;
  return `powershell -NoProfile -Command "${inner}"`;
}

function getOsLabel(os = state.targetOs) {
  if (os === 'windows') return 'Windows (Win 7–11 / CMD & PowerShell)';
  if (os === 'macos') return state.macosFallback ? 'macOS (wget + curl fallback)' : 'macOS (wget)';
  return 'Linux (wget)';
}

function updatePreview() {
  const sample = state.selectedEntry || state.filtered.find((e) => e.directDownload) || state.filtered[0];
  dom.previewLabel.textContent = `Active Command Preview — ${getOsLabel()}`;
  const folderParts = [];
  if (state.dirHandle) {
    folderParts.push(`Browser folder: ${state.dirHandle.name}`);
  }
  if (state.folderPath.trim()) {
    folderParts.push(`Terminal path: ${state.folderPath.trim()}`);
  }
  dom.folderActiveLabel.textContent = folderParts.length
    ? folderParts.join(' · ')
    : 'Folder: current working directory';
  dom.previewCommand.textContent = sample
    ? buildTerminalCommand(sample)
    : 'No entry matches active filters.';
}

function applyTheme(nextTheme) {
  if (nextTheme) {
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  }
  const current = document.documentElement.getAttribute('data-theme')
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const isDark = current === 'dark';
  dom.themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  dom.themeToggleBtn.textContent = isDark ? 'Light Theme' : 'Dark Theme';
}

function syncOsButtons() {
  for (const btn of dom.osButtons) {
    const active = btn.dataset.os === state.targetOs;
    btn.setAttribute('aria-pressed', String(active));
  }
  dom.macosFallbackToggle.disabled = state.targetOs !== 'macos';
  dom.macosFallbackToggle.checked = state.macosFallback;
  renderTable();
  updatePreview();
}

function buildFilenameElement(filename) {
  const wrapper = document.createElement('span');
  wrapper.className = 'filename';
  const dotIdx = filename.lastIndexOf('.');
  if (dotIdx > 0 && dotIdx < filename.length - 1) {
    const head = document.createElement('span');
    head.textContent = filename.slice(0, dotIdx);
    const tail = document.createTextNode(filename.slice(dotIdx));
    wrapper.append(head, tail);
  } else {
    const head = document.createElement('span');
    head.textContent = filename;
    wrapper.append(head);
  }
  wrapper.title = filename;
  return wrapper;
}

function createCopyControl(label, textToCopy, ariaLabel, extraClass = '') {
  const wrap = document.createElement('span');
  wrap.className = 'copy-wrap';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `btn copy-button ${extraClass}`.trim();
  btn.textContent = label;
  btn.setAttribute('aria-label', ariaLabel);
  btn.addEventListener('click', () => {
    const resolved = typeof textToCopy === 'function' ? textToCopy() : textToCopy;
    copyStringWithFeedback(btn, resolved, 'Copied');
  });

  const tip = document.createElement('span');
  tip.className = 'copy-tip';
  tip.setAttribute('role', 'status');

  wrap.append(btn, tip);
  return wrap;
}

async function ensureDirectoryHandle() {
  if (!('showDirectoryPicker' in window)) {
    return null;
  }
  if (!state.dirHandle) {
    state.dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
    updatePreview();
    announceGlobal(`Selected local folder ${state.dirHandle.name}`);
  } else {
    const perm = await state.dirHandle.queryPermission({ mode: 'readwrite' });
    if (perm !== 'granted') {
      const req = await state.dirHandle.requestPermission({ mode: 'readwrite' });
      if (req !== 'granted') {
        throw new Error('Folder write permission was declined.');
      }
    }
  }
  return state.dirHandle;
}

function downloadHelperScript(entry) {
  const isWin = state.targetOs === 'windows';
  const dir = resolveTerminalDir();
  let content = '';
  let scriptName = '';
  if (isWin) {
    scriptName = `download-${entry.id}.ps1`;
    const targetDirLine = dir
      ? `$TargetDir = ${psSingleQuote(dir)}\nNew-Item -ItemType Directory -Force -Path $TargetDir | Out-Null\nSet-Location -LiteralPath $TargetDir\n`
      : '$TargetDir = $PSScriptRoot\nSet-Location -LiteralPath $TargetDir\n';
    content = `# playwithserver direct official downloader\n$ErrorActionPreference = 'Stop'\n${targetDirLine}try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}\n$OutFile = Join-Path (Get-Location) ${psSingleQuote(entry.filename)}\nWrite-Host "Downloading ${entry.filename}..."\nif (Get-Command curl.exe -ErrorAction SilentlyContinue) {\n  curl.exe -fL -C - -o $OutFile ${psSingleQuote(entry.url)}\n} else {\n  (New-Object Net.WebClient).DownloadFile(${psSingleQuote(entry.url)}, $OutFile)\n}\nWrite-Host "Saved to $OutFile"\n`;
  } else {
    scriptName = `download-${entry.id}.sh`;
    const dirLine = dir ? `mkdir -p ${posixQuote(dir)}\ncd ${posixQuote(dir)}\n` : '';
    content = `#!/usr/bin/env bash\nset -euo pipefail\n${dirLine}if command -v wget >/dev/null 2>&1; then\n  wget -c -O ${posixQuote(entry.filename)} ${posixQuote(entry.url)}\nelse\n  curl -fL -C - -o ${posixQuote(entry.filename)} ${posixQuote(entry.url)}\nfi\necho "Saved ${entry.filename}"\n`;
  }
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = scriptName;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
}

function openCorsFallbackModal(entry, reasonText) {
  state.lastDialogEntry = entry;
  dom.corsDialogDesc.textContent = reasonText;
  dom.corsDialogCmd.textContent = buildTerminalCommand(entry);
  dom.corsDirectLink.href = entry.url;
  dom.corsDirectLink.setAttribute('download', entry.filename);
  dom.corsDialog.showModal();
}

function formatMiB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function saveEntryToLocalFolder(entry) {
  if (!entry.directDownload) {
    window.open(entry.url, '_blank', 'noopener');
    return;
  }

  let handle;
  try {
    handle = await ensureDirectoryHandle();
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return;
    }
    openCorsFallbackModal(entry, `Folder picker could not be opened (${err.message}). Use Browser Download or copy the terminal command below:`);
    return;
  }

  if (!handle) {
    openCorsFallbackModal(entry, 'This browser does not support File System Access API folder streaming (use Chrome or Edge, or use Browser Download / terminal command below):');
    return;
  }

  const fetchTarget = state.companionOnline
    ? `./api/proxy?url=${encodeURIComponent(entry.url)}`
    : entry.url;

  if (state.activeAbort) {
    state.activeAbort.abort();
  }
  const controller = new AbortController();
  state.activeAbort = controller;

  dom.transferBar.hidden = false;
  dom.transferTitle.textContent = `Saving ${entry.filename} -> folder "${handle.name}"…`;
  dom.transferProgress.removeAttribute('value');
  dom.transferDetail.textContent = 'Connecting to official mirror…';

  try {
    const response = await fetch(fetchTarget, { signal: controller.signal });
    if (!response.ok || !response.body) {
      throw new Error(`HTTP ${response.status} from server`);
    }

    const totalBytes = Number(response.headers.get('content-length') || 0);
    if (totalBytes > 0) {
      dom.transferProgress.max = totalBytes;
      dom.transferProgress.value = 0;
    }

    const fileHandle = await handle.getFileHandle(entry.filename, { create: true });
    const writable = await fileHandle.createWritable();
    const reader = response.body.getReader();
    let loaded = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        await writable.write(value);
        loaded += value.byteLength;
        if (totalBytes > 0) {
          dom.transferProgress.value = loaded;
          const pct = Math.min(100, Math.round((loaded / totalBytes) * 100));
          dom.transferDetail.textContent = `${formatMiB(loaded)} / ${formatMiB(totalBytes)} (${pct}%)`;
        } else {
          dom.transferDetail.textContent = `${formatMiB(loaded)} downloaded…`;
        }
      }
      await writable.close();
      dom.transferTitle.textContent = `Saved ${entry.filename} into "${handle.name}"`;
      dom.transferDetail.textContent = `Completed (${formatMiB(loaded)}). Verify checksum before use.`;
      announceGlobal(`Finished saving ${entry.filename} into ${handle.name}`);
    } catch (streamErr) {
      await writable.abort().catch(() => {});
      throw streamErr;
    }
  } catch (err) {
    dom.transferBar.hidden = true;
    if (err instanceof DOMException && err.name === 'AbortError') {
      announceGlobal(`Cancelled download of ${entry.filename}`);
      return;
    }
    const reason = state.companionOnline
      ? `Local companion download failed (${err.message}). You can trigger a direct browser download or copy the folder-targeted command below:`
      : `Mirror "${new URL(entry.url).hostname}" does not allow cross-origin browser JS streaming (CORS) in static web mode. Click "Start Browser Download", run the local companion (scripts/images-portal.ps1), or copy this folder-targeted terminal command:`;
    openCorsFallbackModal(entry, reason);
  } finally {
    if (state.activeAbort === controller) {
      state.activeAbort = null;
    }
  }
}

function renderTable() {
  const query = state.searchQuery.trim().toLowerCase();
  state.filtered = state.entries.filter((entry) => {
    if (state.activeOsFilter !== 'all' && entry.os !== state.activeOsFilter) return false;
    if (state.familyFilter !== 'all' && entry.family !== state.familyFilter) return false;
    if (state.formatFilter !== 'all' && entry.format !== state.formatFilter) return false;
    if (!query) return true;
    const haystack = `${entry.os} ${entry.family} ${entry.derivative} ${entry.name} ${entry.arch} ${entry.format} ${entry.filename} ${entry.notes}`.toLowerCase();
    return haystack.includes(query);
  });

  dom.visibleCount.textContent = String(state.filtered.length);
  dom.emptyState.hidden = state.filtered.length > 0;

  const cmdShortLabel = state.targetOs === 'windows'
    ? 'Copy Windows'
    : state.targetOs === 'macos'
      ? 'Copy macOS wget'
      : 'Copy Linux wget';

  const rows = state.filtered.map((entry) => {
    const tr = document.createElement('tr');
    tr.addEventListener('click', (event) => {
      if (event.target.closest('button, a')) return;
      state.selectedEntry = entry;
      updatePreview();
    });

    const th = document.createElement('th');
    th.scope = 'row';

    const title = document.createElement('div');
    title.className = 'dist-title';
    title.textContent = entry.name;

    const chain = document.createElement('div');
    chain.className = 'dist-chain';
    chain.textContent = `${entry.os} -> ${entry.family} -> ${entry.derivative}`;

    const notes = document.createElement('p');
    notes.className = 'dist-notes';
    notes.textContent = entry.notes;

    const metaLinks = document.createElement('div');
    metaLinks.className = 'meta-links';

    const guideLink = document.createElement('a');
    guideLink.href = `${GITHUB_TREE_BASE}${entry.docPath}`;
    guideLink.target = '_blank';
    guideLink.rel = 'noopener';
    guideLink.textContent = 'Runbook Guide';
    metaLinks.append(guideLink);

    if (entry.checksumUrl) {
      const sumLink = document.createElement('a');
      sumLink.href = entry.checksumUrl;
      sumLink.target = '_blank';
      sumLink.rel = 'noopener';
      sumLink.textContent = 'Checksums / Portal';
      metaLinks.append(sumLink);
    }

    th.append(title, chain, notes, metaLinks);

    const tdFormat = document.createElement('td');
    const formatStack = document.createElement('div');
    formatStack.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;';

    const fmtBadge = document.createElement('span');
    fmtBadge.className = `pill-badge ${entry.directDownload ? 'pill-direct' : 'pill-portal'}`;
    fmtBadge.textContent = entry.format;

    const archBadge = document.createElement('span');
    archBadge.className = 'pill-badge';
    archBadge.textContent = entry.arch;

    formatStack.append(fmtBadge, archBadge);
    tdFormat.append(formatStack);

    const tdFile = document.createElement('td');
    tdFile.className = 'file-cell';
    tdFile.append(buildFilenameElement(entry.filename));
    const urlSub = document.createElement('span');
    urlSub.className = 'url-sub';
    urlSub.textContent = entry.url;
    urlSub.title = entry.url;
    tdFile.append(urlSub);

    const tdActions = document.createElement('td');
    const actionsRow = document.createElement('div');
    actionsRow.className = 'actions-row';

    if (entry.directDownload) {
      const dlLink = document.createElement('a');
      dlLink.className = 'btn-link btn-primary';
      dlLink.href = entry.url;
      dlLink.setAttribute('download', entry.filename);
      dlLink.target = '_blank';
      dlLink.rel = 'noopener';
      dlLink.textContent = 'Download ISO/Img';
      dlLink.setAttribute('aria-label', `Download ${entry.filename} from official mirror`);

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'btn';
      saveBtn.textContent = 'Pilih Folder & Save';
      saveBtn.setAttribute('aria-label', `Choose local folder and save ${entry.filename}`);
      saveBtn.addEventListener('click', () => {
        state.selectedEntry = entry;
        updatePreview();
        saveEntryToLocalFolder(entry);
      });

      actionsRow.append(dlLink, saveBtn);
    } else {
      const portalLink = document.createElement('a');
      portalLink.className = 'btn-link btn-primary';
      portalLink.href = entry.url;
      portalLink.target = '_blank';
      portalLink.rel = 'noopener';
      portalLink.textContent = 'Open Official Portal';
      actionsRow.append(portalLink);
    }

    actionsRow.append(
      createCopyControl(
        'Copy Link',
        entry.url,
        `Copy direct official link for ${entry.name} (${entry.arch})`,
      ),
      createCopyControl(
        cmdShortLabel,
        () => {
          state.selectedEntry = entry;
          updatePreview();
          return buildTerminalCommand(entry);
        },
        `Copy ${getOsLabel()} terminal command for ${entry.filename}`,
      ),
    );

    tdActions.append(actionsRow);
    tr.append(th, tdFormat, tdFile, tdActions);
    return tr;
  });

  dom.tbody.replaceChildren(...rows);
  updatePreview();
}

function populateDropdowns() {
  const families = [...new Set(state.entries.map((e) => e.family))];
  const formats = [...new Set(state.entries.map((e) => e.format))];

  const famOptions = [new Option('All Families', 'all')];
  for (const fam of families) {
    famOptions.push(new Option(fam, fam));
  }
  dom.familySelect.replaceChildren(...famOptions);

  const fmtOptions = [new Option('All Formats', 'all')];
  for (const fmt of formats) {
    fmtOptions.push(new Option(fmt, fmt));
  }
  dom.formatSelect.replaceChildren(...fmtOptions);
}

function setupRovingFallback() {
  if ('focusGroup' in HTMLElement.prototype) return;

  const toolbar = document.querySelector('[role="toolbar"]');
  if (toolbar) {
    const items = [...toolbar.querySelectorAll('button, input')];
    items.forEach((el, i) => (el.tabIndex = i ? -1 : 0));
    toolbar.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) {
        items.forEach((el) => (el.tabIndex = el === target ? 0 : -1));
      }
    });
    toolbar.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      if (event.target.tagName === 'INPUT') return;
      const idx = items.indexOf(document.activeElement);
      if (idx < 0) return;
      event.preventDefault();
      let next = idx;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = items.length - 1;
      else next = (idx + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
      items[next].focus();
    });
  }

  dom.tablist.setAttribute('role', 'tablist');
  dom.tabs.forEach((tab) => tab.setAttribute('role', 'tab'));
  dom.tabs.forEach((tab, i) => (tab.tabIndex = i ? -1 : 0));
  dom.tablist.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const idx = dom.tabs.indexOf(document.activeElement);
    if (idx < 0) return;
    event.preventDefault();
    let next = idx;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = dom.tabs.length - 1;
    else next = (idx + (event.key === 'ArrowRight' ? 1 : -1) + dom.tabs.length) % dom.tabs.length;
    dom.tabs[next].focus();
    dom.tabs[next].click();
  });
}

function setupInvokerCopyFallback() {
  document.addEventListener('command', (event) => {
    if (event.command === '--copy') {
      const target = event.target;
      const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
      copyStringWithFeedback(event.source, text, 'Copied');
    }
  }, true);

  if (!('CommandEvent' in window)) {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const btn = event.target.closest('button[command="--copy"]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (!target) return;
      const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
      copyStringWithFeedback(btn, text, 'Copied');
    });
  }
}

async function detectCompanionServer() {
  try {
    const res = await fetch('./api/health', { signal: AbortSignal.timeout(1500) });
    if (res.ok) {
      const data = await res.json();
      if (data?.ok) {
        state.companionOnline = true;
        dom.companionBadge.dataset.mode = 'companion';
        dom.companionBadge.textContent = 'Local Streaming Companion Ready';
      }
    }
  } catch {
    state.companionOnline = false;
  }
}

async function init() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  applyTheme(savedTheme);
  dom.folderPathInput.value = state.folderPath;

  setupRovingFallback();
  setupInvokerCopyFallback();

  dom.themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme')
      || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  dom.companionHelpBtn.addEventListener('click', () => dom.companionDialog.showModal());
  dom.closeCompanionDialog.addEventListener('click', () => dom.companionDialog.close());
  dom.closeCorsDialog.addEventListener('click', () => dom.corsDialog.close());
  dom.downloadHelperBtn.addEventListener('click', () => {
    if (state.lastDialogEntry) downloadHelperScript(state.lastDialogEntry);
  });

  dom.osButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.targetOs = btn.dataset.os;
      localStorage.setItem(STORAGE_KEYS.targetOs, state.targetOs);
      syncOsButtons();
      announceGlobal(`Target OS switched to ${getOsLabel()}`);
    });
  });

  dom.macosFallbackToggle.addEventListener('change', () => {
    state.macosFallback = dom.macosFallbackToggle.checked;
    localStorage.setItem(STORAGE_KEYS.macosFallback, String(state.macosFallback));
    updatePreview();
  });

  dom.pickFolderBtn.addEventListener('click', async () => {
    if (!('showDirectoryPicker' in window)) {
      announceGlobal('Browser folder picker unavailable; enter terminal folder path manually.');
      dom.folderPathInput.focus();
      return;
    }
    try {
      state.dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      updatePreview();
      announceGlobal(`Browser destination folder set to ${state.dirHandle.name}`);
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        announceGlobal(`Folder selection failed: ${err.message}`);
      }
    }
  });

  dom.folderPathInput.addEventListener('input', () => {
    state.folderPath = dom.folderPathInput.value;
    localStorage.setItem(STORAGE_KEYS.folderPath, state.folderPath);
    updatePreview();
  });

  dom.resetFolderBtn.addEventListener('click', () => {
    state.dirHandle = null;
    state.folderPath = '';
    dom.folderPathInput.value = '';
    localStorage.removeItem(STORAGE_KEYS.folderPath);
    updatePreview();
    announceGlobal('Destination folder reset to current directory');
  });

  dom.tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeOsFilter = tab.dataset.filterOs;
      for (const t of dom.tabs) {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.toggleAttribute('focusgroupstart', selected);
        if (!('focusGroup' in HTMLElement.prototype)) {
          t.tabIndex = selected ? 0 : -1;
        }
      }
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      renderTable();
    });
  });

  dom.searchInput.addEventListener('input', () => {
    state.searchQuery = dom.searchInput.value;
    renderTable();
  });

  dom.familySelect.addEventListener('change', () => {
    state.familyFilter = dom.familySelect.value;
    renderTable();
  });

  dom.formatSelect.addEventListener('change', () => {
    state.formatFilter = dom.formatSelect.value;
    renderTable();
  });

  dom.cancelTransferBtn.addEventListener('click', () => {
    state.activeAbort?.abort();
  });

  try {
    const res = await fetch('catalog.json', { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const catalog = await res.json();
    state.entries = structuredClone(catalog.entries || []);
    populateDropdowns();
    syncOsButtons();
  } catch (err) {
    dom.emptyState.hidden = false;
    dom.emptyState.textContent = `Failed to load catalog.json: ${err.message}`;
  }

  detectCompanionServer();
}

init();
