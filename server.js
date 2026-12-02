(function() {
    const API_BASE = 'https://de3bes-224b4.containers.snapdeploy.app';

    const existing = document.getElementById('nis-comms-overlay');
    if (existing) existing.remove();
    const existingStyle = document.getElementById('nis-comms-styles');
    if (existingStyle) existingStyle.remove();

    const SVG_ICONS = {
        fire: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>`,
        minus: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block;"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
        xmark: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block;"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
        user: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z"/></svg>`,
        userCheck: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M10 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h13.5l-1.5-1.5 5.5-5.5 1.4 1.4-6.9 6.9H20v-2c0-3.33-6.67-5-10-5zm11.7-4.3-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2 5.2-5.2z"/></svg>`,
        userLock: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M10 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h11v-3.5c0-1.66 1.34-3 3-3h.8c-1.4-.32-3.1-.5-4.8-.5zm10 1v-1.5a2.5 2.5 0 0 0-5 0V15h-1v6h7v-6h-1zm-1.2 0h-2.6v-1.5a1.3 1.3 0 0 1 2.6 0V15z"/></svg>`,
        server: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M4 3h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 3v2h2V6H6zm-2 7h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zm2 3v2h2v-2H6z"/></svg>`,
        gear: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6z"/></svg>`,
        circle: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><circle cx="12" cy="12" r="8"/></svg>`,
        plus: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block;"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
        send: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>`,
        logout: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block;"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
        bell: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>`,
        search: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" style="display:block;"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`
    };
    const svgIcon = (name, extraStyle = '') => `<span style="display:inline-flex;align-items:center;justify-content:center;${extraStyle}">${SVG_ICONS[name] || ''}</span>`;

    // --- Backend HTTP Helpers ---
    async function apiSignup(username, password) {
        const res = await fetch(`${API_BASE}/api/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        return res.json();
    }

    async function apiLogin(username, password) {
        const res = await fetch(`${API_BASE}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        return res.json();
    }

    async function apiGetRooms(q = '') {
        const res = await fetch(`${API_BASE}/api/rooms?q=${encodeURIComponent(q)}`);
        return res.json();
    }

    async function apiCreateRoom(name, subject = 'Science', limit = 8) {
        const res = await fetch(`${API_BASE}/api/rooms`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, subject, limit })
        });
        return res.json();
    }

    async function apiJoinRoom(roomId, username) {
        const res = await fetch(`${API_BASE}/api/rooms/${encodeURIComponent(roomId)}/join`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username })
        });
        return res.json();
    }

    async function apiLeaveRoom(roomId, username, useBeacon = false) {
        const url = `${API_BASE}/api/rooms/${encodeURIComponent(roomId)}/leave`;
        const payload = JSON.stringify({ username });
        if (useBeacon && navigator.sendBeacon) {
            const blob = new Blob([payload], { type: 'application/json' });
            navigator.sendBeacon(url, blob);
            return;
        }
        try {
            await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: payload,
                keepalive: true
            });
        } catch (_) {}
    }

    async function apiSendMessage(roomId, sender, text) {
        const res = await fetch(`${API_BASE}/api/messages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ roomId, sender, text })
        });
        return res.json();
    }

    function startMessagePolling(roomId, onNewMessages, intervalMs = 2000) {
        let lastId = 0;

        async function poll() {
            try {
                const res = await fetch(`${API_BASE}/api/messages?roomId=${encodeURIComponent(roomId)}&after=${lastId}`);
                const data = await res.json();
                if (Array.isArray(data.messages) && data.messages.length > 0) {
                    lastId = data.messages[data.messages.length - 1].id;
                    onNewMessages(data.messages);
                }
            } catch (_) {}
        }

        poll();
        const timer = setInterval(poll, intervalMs);
        return () => clearInterval(timer);
    }

    const style = document.createElement('style');
    style.id = 'nis-comms-styles';
    style.textContent = `
        #nis-comms-overlay * {
            box-sizing: border-box;
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            text-shadow: 0 0 6px rgba(255, 255, 255, 0.95), 0 0 2px rgba(255, 255, 255, 0.9);
        }
        .nis-scroll::-webkit-scrollbar { width: 3px; }
        .nis-scroll::-webkit-scrollbar-track { background: transparent; }
        .nis-scroll::-webkit-scrollbar-thumb { background: rgba(15, 23, 42, 0.28); border-radius: 4px; }
        .nis-btn {
            background: rgba(255, 255, 255, 0.36);
            border: 1px solid rgba(15, 23, 42, 0.25);
            color: #0f172a;
            border-radius: 5px;
            padding: 3px 6px;
            font-size: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.14s ease;
        }
        .nis-btn:hover { background: rgba(255, 255, 255, 0.6); }
        .nis-btn-dark {
            background: rgba(15, 23, 42, 0.88);
            border-color: rgba(15, 23, 42, 0.95);
            color: #ffffff;
            font-weight: 700;
            text-shadow: none;
        }
        .nis-btn-dark:hover { background: rgba(15, 23, 42, 0.98); }
        .nis-btn-danger {
            background: rgba(185, 28, 28, 0.86);
            border-color: rgba(153, 27, 27, 0.92);
            color: #ffffff;
            text-shadow: none;
        }
        .nis-input, .nis-select {
            background: rgba(255, 255, 255, 0.38);
            border: 1px solid rgba(15, 23, 42, 0.25);
            color: #0f172a;
            border-radius: 5px;
            padding: 3px 5px;
            font-size: 10px;
            font-weight: 600;
            outline: none;
            max-width: 100%;
        }
        .nis-auth-input {
            padding: 6px 8px !important;
            font-size: 11px !important;
            border-radius: 6px !important;
            background: rgba(255, 255, 255, 0.44) !important;
        }
        .nis-input::placeholder { color: #334155; font-weight: 500; }
        .nis-select option { background: #ffffff; color: #0f172a; }
        .nis-letter-btn {
            min-width: 20px;
            height: 20px;
            padding: 0 5px;
            border-radius: 5px;
            border: 1px solid rgba(15, 23, 42, 0.28);
            background: rgba(255, 255, 255, 0.42);
            color: #0f172a;
            font-size: 10px;
            font-weight: 800;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            white-space: nowrap;
        }
        .nis-letter-btn:hover { background: rgba(255, 255, 255, 0.68); }
        .nis-letter-btn.active,
        .nis-letter-btn.picked {
            background: rgba(15, 23, 42, 0.88);
            color: #ffffff;
            text-shadow: none;
        }
        .nis-picker-box {
            position: relative;
            padding: 4px 5px;
            border-radius: 6px;
            background: rgba(255, 255, 255, 0.65);
            backdrop-filter: blur(2.5px);
            border: 1px solid rgba(15, 23, 42, 0.26);
            margin-bottom: 3px;
            box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12);
        }
        .nis-picker-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 2px;
            margin-top: 3px;
        }
        .nis-opt-btn {
            padding: 2px 1px;
            border-radius: 4px;
            border: 1px solid rgba(15, 23, 42, 0.2);
            background: rgba(255, 255, 255, 0.58);
            color: #0f172a;
            font-size: 9px;
            font-weight: 700;
            cursor: pointer;
            text-align: center;
        }
        .nis-opt-btn:hover { background: rgba(255, 255, 255, 0.92); }
        .nis-opt-btn.selected {
            background: rgba(15, 23, 42, 0.88);
            color: #ffffff;
            text-shadow: none;
        }
        .nis-msg-line {
            font-size: 10px;
            line-height: 1.25;
            color: #0f172a;
            background: rgba(255, 255, 255, 0.26);
            border: 1px solid rgba(15, 23, 42, 0.12);
            border-radius: 4px;
            padding: 2px 5px;
            word-break: break-word;
        }
        .nis-toast {
            position: absolute; bottom: 6px; left: 50%; transform: translateX(-50%);
            background: rgba(15, 23, 42, 0.9); color: #ffffff; padding: 4px 8px;
            border-radius: 6px; font-size: 9px; font-weight: 600; z-index: 120;
            pointer-events: none; white-space: nowrap; text-shadow: none;
        }
    `;
    document.head.appendChild(style);

    const SUBJECT_SETS = {
        'Math': { mode: 'math', types: ['MCQ', 'MWP'] },
        'Science': { mode: 'standard', types: ['MCQ', 'FIB', 'SAQ', 'TAF', 'MAT'] },
        'History': { mode: 'standard', types: ['MCQ', 'FIB', 'SAQ', 'TAF', 'MAP', 'PSG'] },
        'Arabic': { mode: 'standard', types: ['MCQ', 'TAF', 'SAQ', 'ERB', 'DLL'] },
        'Arabic Social': { mode: 'standard', types: ['BMT', 'DLL', 'TAF', 'FIB', 'CHS'] },
        'English': { mode: 'standard', types: ['MCQ', 'FIB', 'SAQ', 'TAF'] },
        'German': { mode: 'standard', types: ['MCQ', 'FIB', 'SAQ', 'TAF'] }
    };

    let state = {
        isLoggedIn: false,
        currentUser: null,
        activeTab: 'user', // 'user' | 'servers' | 'settings'
        isMinimized: false,
        isHidden: false,
        selectedSubject: 'Science',
        servers: [],
        roomSearchQuery: '',
        showCreateModal: false,
        activeServer: null,
        joiningTarget: null,
        countdownTimer: null,
        countdownVal: 5,
        chatRole: 'questioner', // 'questioner' | 'answerer' | 'typing'
        openPicker: null, // null | 'P' | 'Q' | 'T' | 'S' | 'M' | 'TF'
        pickedP: null,
        pickedQ: null,
        pickedT: null,
        pickedS: null,
        pickedM: null,
        pickedTF: null,
        messages: [],
        stopPolling: null
    };

    function resetPickedValues() {
        state.pickedP = null;
        state.pickedQ = null;
        state.pickedT = null;
        state.pickedS = null;
        state.pickedM = null;
        state.pickedTF = null;
    }

    function stopActivePolling() {
        if (typeof state.stopPolling === 'function') {
            state.stopPolling();
            state.stopPolling = null;
        }
    }

    function leaveActiveServer(useBeacon = false) {
        stopActivePolling();
        const srv = state.activeServer;
        const user = state.currentUser;
        state.activeServer = null;
        state.openPicker = null;
        state.messages = [];
        resetPickedValues();
        if (srv && user) {
            apiLeaveRoom(srv.id, user, useBeacon);
        }
    }

    window.addEventListener('pagehide', () => {
        if (state.activeServer && state.currentUser) {
            leaveActiveServer(true);
        }
    });

    const root = document.createElement('div');
    root.id = 'nis-comms-overlay';
    Object.assign(root.style, {
        position: 'fixed',
        top: '50%',
        right: '10px',
        left: 'auto',
        transform: 'translateY(-50%)',
        width: '268px',
        height: '310px',
        backgroundColor: 'rgba(255, 255, 255, 0.16)',
        backdropFilter: 'blur(2.5px)',
        WebkitBackdropFilter: 'blur(2.5px)',
        border: '1px solid rgba(15, 23, 42, 0.22)',
        borderRadius: '10px',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)',
        color: '#0f172a',
        zIndex: '99999999',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'width 0.16s ease, height 0.16s ease, border-radius 0.16s ease'
    });

    const topBar = document.createElement('div');
    Object.assign(topBar.style, {
        height: '28px',
        padding: '0 7px',
        backgroundColor: 'rgba(255, 255, 255, 0.24)',
        borderBottom: '1px solid rgba(15, 23, 42, 0.16)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'ns-resize',
        userSelect: 'none',
        flexShrink: '0'
    });

    const titleSpan = document.createElement('span');
    titleSpan.style.fontSize = '11px';
    titleSpan.style.fontWeight = '700';
    titleSpan.style.color = '#0f172a';
    titleSpan.innerHTML = `${svgIcon('fire', 'color:#0f172a;margin-right:4px;')}BLB Study Sync`;

    const winControls = document.createElement('div');
    winControls.style.display = 'flex';
    winControls.style.gap = '3px';

    function makeTopBtn(iconName, title, hoverBg) {
        const b = document.createElement('button');
        b.innerHTML = svgIcon(iconName);
        b.title = title;
        Object.assign(b.style, {
            width: '20px', height: '20px', borderRadius: '5px', border: '1px solid rgba(15,23,42,0.18)',
            background: 'rgba(255,255,255,0.32)', color: '#0f172a', cursor: 'pointer',
            fontSize: '10px', display: 'grid', placeItems: 'center'
        });
        b.onmouseenter = () => b.style.background = hoverBg;
        b.onmouseleave = () => b.style.background = 'rgba(255,255,255,0.32)';
        return b;
    }

    const btnMin = makeTopBtn('minus', 'Minimize to Circle', 'rgba(15,23,42,0.14)');
    const btnClose = makeTopBtn('xmark', 'Hide (H or 3x Tap)', 'rgba(185,28,28,0.22)');

    winControls.append(btnMin, btnClose);
    topBar.append(titleSpan, winControls);
    root.appendChild(topBar);

    const mainSplit = document.createElement('div');
    Object.assign(mainSplit.style, {
        display: 'flex',
        flex: '1',
        minHeight: '0',
        overflow: 'hidden',
        position: 'relative'
    });

    const viewContainer = document.createElement('div');
    Object.assign(viewContainer.style, {
        flex: '1',
        minHeight: '0',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        padding: '7px'
    });

    const rightSidebar = document.createElement('div');
    Object.assign(rightSidebar.style, {
        width: '34px',
        backgroundColor: 'rgba(255, 255, 255, 0.18)',
        borderLeft: '1px solid rgba(15, 23, 42, 0.16)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '6px 0',
        gap: '6px',
        flexShrink: '0'
    });

    mainSplit.append(viewContainer, rightSidebar);
    root.appendChild(mainSplit);

    const miniCircle = document.createElement('div');
    miniCircle.innerHTML = svgIcon('fire', 'font-size:16px;color:#0f172a;');
    miniCircle.title = 'Click to restore';
    Object.assign(miniCircle.style, {
        display: 'none',
        width: '100%',
        height: '100%',
        placeItems: 'center',
        cursor: 'pointer',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.28)'
    });
    root.appendChild(miniCircle);

    function showToast(msg, isSuccess = false) {
        if (state.isHidden || state.isMinimized) return;
        const old = mainSplit.querySelector('.nis-toast');
        if (old) old.remove();
        const t = document.createElement('div');
        t.className = 'nis-toast';
        if (isSuccess) t.style.background = 'rgba(21, 128, 61, 0.92)';
        t.innerText = msg;
        mainSplit.appendChild(t);
        setTimeout(() => t.remove(), 2200);
    }

    const navItems = [
        { id: 'user', icon: 'user', title: 'Account (Login / Register)' },
        { id: 'servers', icon: 'server', title: 'Chat Rooms' },
        { id: 'settings', icon: 'gear', title: 'Subject & Question Settings', bottom: true }
    ];

    const navButtons = {};
    navItems.forEach(item => {
        if (item.bottom) {
            const spacer = document.createElement('div');
            spacer.style.flex = '1';
            rightSidebar.appendChild(spacer);
        }
        const btn = document.createElement('button');
        btn.innerHTML = svgIcon(item.icon);
        btn.title = item.title;
        Object.assign(btn.style, {
            width: '24px', height: '24px', borderRadius: '6px', border: 'none',
            background: 'transparent', color: '#1e293b', cursor: 'pointer',
            fontSize: '12px', display: 'grid', placeItems: 'center', transition: 'all 0.14s'
        });
        btn.onclick = () => {
            if (!state.isLoggedIn && item.id !== 'user') {
                showToast('Please login first');
                return;
            }
            if (state.countdownTimer) {
                clearInterval(state.countdownTimer);
                state.countdownTimer = null;
                state.joiningTarget = null;
            }
            leaveActiveServer();
            viewContainer.style.padding = '7px';
            state.showCreateModal = false;
            state.activeTab = item.id;
            updateDimensions();
            render();
        };
        navButtons[item.id] = btn;
        rightSidebar.appendChild(btn);
    });

    function dockRight() {
        root.style.left = 'auto';
        root.style.right = '10px';
    }

    function setHidden(hidden) {
        state.isHidden = hidden;
        state.openPicker = null;
        root.style.display = hidden ? 'none' : 'flex';
        if (!hidden) {
            state.isMinimized = false;
            updateDimensions();
            render();
        }
    }

    function updateDimensions() {
        if (state.isHidden) {
            root.style.display = 'none';
            return;
        }
        root.style.display = 'flex';
        dockRight();

        if (state.isMinimized) {
            topBar.style.display = 'none';
            mainSplit.style.display = 'none';
            miniCircle.style.display = 'grid';
            root.style.width = '40px';
            root.style.height = '40px';
            root.style.borderRadius = '50%';
            return;
        }

        topBar.style.display = 'flex';
        mainSplit.style.display = 'flex';
        miniCircle.style.display = 'none';
        root.style.borderRadius = '10px';

        const inCompactChat = state.activeTab === 'servers' && !!state.activeServer;
        rightSidebar.style.display = inCompactChat ? 'none' : 'flex';

        if (inCompactChat) {
            root.style.width = '248px';
            root.style.height = '215px';
        } else {
            root.style.width = '268px';
            root.style.height = '310px';
        }
    }

    btnMin.onclick = (e) => {
        e.stopPropagation();
        state.isMinimized = true;
        state.openPicker = null;
        updateDimensions();
    };

    miniCircle.onclick = () => {
        state.isMinimized = false;
        updateDimensions();
    };

    btnClose.onclick = (e) => {
        e.stopPropagation();
        setHidden(true);
    };

    let shiftPresses = [];
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Shift' && !e.repeat) {
            if (state.isHidden) {
                const now = Date.now();
                shiftPresses = shiftPresses.filter(t => now - t < 1200);
                shiftPresses.push(now);
                if (shiftPresses.length >= 3) {
                    shiftPresses = [];
                    setHidden(false);
                }
            }
            return;
        }

        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);
        if (!isTyping && !state.isHidden && (e.key === 'h' || e.key === 'H')) {
            e.preventDefault();
            setHidden(true);
        }
    });

    let touchTimestamps = [];
    document.addEventListener('touchstart', () => {
        const now = Date.now();
        if (state.isHidden) {
            touchTimestamps = touchTimestamps.filter(t => now - t < 1200);
            touchTimestamps.push(now);
            if (touchTimestamps.length >= 4) {
                touchTimestamps = [];
                setHidden(false);
            }
        } else {
            touchTimestamps = touchTimestamps.filter(t => now - t < 900);
            touchTimestamps.push(now);
            if (touchTimestamps.length >= 3) {
                touchTimestamps = [];
                setHidden(true);
            }
        }
    }, { passive: true });

    let dragging = false, startY, startTop;
    topBar.addEventListener('mousedown', (e) => {
        if (e.target.closest('button')) return;
        dragging = true;
        const rect = root.getBoundingClientRect();
        root.style.transform = 'none';
        root.style.top = rect.top + 'px';
        dockRight();
        startY = e.clientY;
        startTop = rect.top;
    });
    document.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        const maxTop = Math.max(8, window.innerHeight - root.offsetHeight - 8);
        const nextTop = Math.min(maxTop, Math.max(8, startTop + (e.clientY - startY)));
        root.style.top = `${nextTop}px`;
        dockRight();
    });
    document.addEventListener('mouseup', () => dragging = false);

    function render() {
        Object.entries(navButtons).forEach(([id, btn]) => {
            if (state.activeTab === id) {
                btn.style.background = 'rgba(15, 23, 42, 0.85)';
                btn.style.color = '#ffffff';
            } else {
                btn.style.background = 'transparent';
                btn.style.color = (!state.isLoggedIn && id !== 'user') ? '#94a3b8' : '#1e293b';
            }
        });

        viewContainer.innerHTML = '';

        if (state.activeTab === 'user') renderUserView();
        else if (state.activeTab === 'servers') renderServersView();
        else if (state.activeTab === 'settings') renderSettingsView();
    }

    // 1. USER AUTH VIEW
    let authMode = 'login';
    function renderUserView() {
        if (state.isLoggedIn) {
            viewContainer.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:7px;text-align:center;">
                    <div style="width:38px;height:38px;border-radius:50%;background:rgba(15,23,42,0.12);border:1px solid rgba(15,23,42,0.3);display:grid;place-items:center;font-size:16px;color:#0f172a;">
                        ${svgIcon('userCheck')}
                    </div>
                    <div>
                        <div style="font-weight:700;font-size:13px;color:#0f172a;">${state.currentUser}</div>
                        <div style="font-size:9px;color:#0f172a;font-weight:600;margin-top:1px;display:inline-flex;align-items:center;gap:4px;">${svgIcon('circle', 'font-size:6px;')} Ready</div>
                    </div>
                    <button id="nis-logout-btn" class="nis-btn nis-btn-danger" style="margin-top:3px;width:105px;padding:5px 8px;">Logout</button>
                </div>
            `;
            viewContainer.querySelector('#nis-logout-btn').onclick = () => {
                leaveActiveServer();
                viewContainer.style.padding = '7px';
                state.isLoggedIn = false;
                state.currentUser = null;
                updateDimensions();
                render();
            };
            return;
        }

        viewContainer.innerHTML = `
            <div style="display:flex;flex-direction:column;justify-content:center;height:100%;gap:7px;">
                <div style="text-align:center;margin-bottom:1px;">
                    <div style="font-size:16px;color:#0f172a;margin-bottom:2px;display:flex;justify-content:center;">${svgIcon('userLock')}</div>
                    <div style="font-weight:700;font-size:12px;color:#0f172a;">${authMode === 'login' ? 'Student Login' : 'Create Account'}</div>
                </div>
                <input id="auth-user" class="nis-input nis-auth-input" placeholder="Username (e.g. ysf)" />
                <input id="auth-pass" type="password" class="nis-input nis-auth-input" placeholder="Password (e.g. 1234)" />
                <button id="auth-submit" class="nis-btn nis-btn-dark" style="padding:6px;font-size:11px;">
                    ${authMode === 'login' ? 'Login' : 'Register'}
                </button>
                <div style="text-align:center;font-size:9px;color:#1e293b;">
                    ${authMode === 'login' ? `No account? <span id="switch-auth" style="color:#0f172a;cursor:pointer;text-decoration:underline;font-weight:800;">Register</span>` 
                                           : `Have an account? <span id="switch-auth" style="color:#0f172a;cursor:pointer;text-decoration:underline;font-weight:800;">Login</span>`}
                </div>
            </div>
        `;

        viewContainer.querySelector('#switch-auth').onclick = () => {
            authMode = authMode === 'login' ? 'register' : 'login';
            renderUserView();
        };

        viewContainer.querySelector('#auth-submit').onclick = async () => {
            const u = viewContainer.querySelector('#auth-user').value.trim();
            const p = viewContainer.querySelector('#auth-pass').value.trim();
            if (!u || !p) return showToast('Enter username and password');

            try {
                if (authMode === 'register') {
                    const data = await apiSignup(u, p);
                    if (data && data.ok) {
                        authMode = 'login';
                        renderUserView();
                        showToast('Registered! Now login', true);
                    } else {
                        showToast((data && data.error) || 'Signup failed');
                    }
                } else {
                    const data = await apiLogin(u, p);
                    if (data && data.ok) {
                        state.isLoggedIn = true;
                        state.currentUser = data.username || u;
                        render();
                    } else {
                        showToast((data && data.error) || 'Invalid login');
                    }
                }
            } catch (_) {
                showToast('Server unreachable');
            }
        };
    }

    // 2. CHAT ROOMS VIEW
    function startJoiningServer(serverObj) {
        stopActivePolling();
        resetPickedValues();
        state.showCreateModal = false;
        state.joiningTarget = serverObj;
        state.countdownVal = 5;
        renderServersView();

        state.countdownTimer = setInterval(async () => {
            state.countdownVal--;
            if (state.countdownVal <= 0) {
                clearInterval(state.countdownTimer);
                state.countdownTimer = null;
                state.activeServer = serverObj;
                state.joiningTarget = null;
                state.openPicker = null;
                state.messages = [];
                if (serverObj.subject && SUBJECT_SETS[serverObj.subject]) {
                    state.selectedSubject = serverObj.subject;
                }
                updateDimensions();
                renderActiveChatRoom();

                try {
                    await apiJoinRoom(serverObj.id, state.currentUser || 'ysf');
                } catch (_) {}

                state.stopPolling = startMessagePolling(serverObj.id, (newMsgs) => {
                    const existingIds = new Set(state.messages.map(m => m.id).filter(Boolean));
                    const fresh = newMsgs.filter(m => !m.id || !existingIds.has(m.id));
                    if (fresh.length > 0) {
                        state.messages = state.messages.concat(fresh);
                        const feed = viewContainer.querySelector('#chat-feed');
                        if (feed && state.activeTab === 'servers' && state.activeServer && !state.isHidden && !state.isMinimized) {
                            fresh.forEach(msgObj => {
                                const row = document.createElement('div');
                                if (msgObj.sys) {
                                    row.style.cssText = 'font-size:8px;color:#1e293b;text-align:center;margin:1px 0;font-weight:600;';
                                    row.innerText = msgObj.text;
                                } else {
                                    const isMe = msgObj.sender === state.currentUser;
                                    row.className = 'nis-msg-line';
                                    row.style.textAlign = isMe ? 'right' : 'left';
                                    row.innerHTML = `<span style="font-weight:800;color:#0f172a;">[${msgObj.sender}]:</span> <span>${msgObj.text}</span>`;
                                }
                                feed.appendChild(row);
                            });
                            scrollFeedToBottom(feed);
                        }
                    }
                }, 2000);
            } else {
                const numEl = viewContainer.querySelector('#countdown-num');
                if (numEl) numEl.innerText = state.countdownVal;
            }
        }, 1000);
    }

    function renderServersView() {
        if (state.joiningTarget) {
            viewContainer.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:8px;text-align:center;">
                    <div style="font-size:10px;color:#0f172a;"><b>${state.joiningTarget.name}</b></div>
                    <div style="font-size:12px;font-weight:700;color:#0f172a;">Joining in</div>
                    <div id="countdown-num" style="font-size:28px;font-weight:800;color:#0f172a;line-height:1;">${state.countdownVal}</div>
                    <button id="cancel-join-btn" class="nis-btn nis-btn-danger" style="width:90px;">Cancel</button>
                </div>
            `;
            viewContainer.querySelector('#cancel-join-btn').onclick = () => {
                clearInterval(state.countdownTimer);
                state.countdownTimer = null;
                state.joiningTarget = null;
                renderServersView();
            };
            return;
        }

        if (state.activeServer) {
            renderActiveChatRoom();
            return;
        }

        viewContainer.style.padding = '7px';
        viewContainer.innerHTML = `
            <div style="font-weight:700;font-size:11px;margin-bottom:5px;display:flex;align-items:center;gap:4px;color:#0f172a;">
                ${svgIcon('server', 'color:#0f172a;')}Chat Rooms
            </div>
            <div style="display:flex;gap:4px;margin-bottom:6px;align-items:center;">
                <div style="position:relative;flex:1;display:flex;align-items:center;">
                    <span style="position:absolute;left:6px;color:#1e293b;pointer-events:none;">${svgIcon('search')}</span>
                    <input id="search-room-inp" class="nis-input" style="width:100%;padding-left:22px;" placeholder="Search rooms..." value="${state.roomSearchQuery}" />
                </div>
                <button id="open-create-modal-btn" class="nis-btn nis-btn-dark" style="display:inline-flex;align-items:center;gap:2px;">${svgIcon('plus')} Create</button>
            </div>
            <div id="srv-list" class="nis-scroll" style="flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:4px;"></div>
            <div id="create-room-modal" style="display:${state.showCreateModal ? 'flex' : 'none'};position:absolute;inset:5px;background:rgba(255,255,255,0.58);backdrop-filter:blur(2.5px);border:1px solid rgba(15,23,42,0.25);border-radius:8px;padding:7px;flex-direction:column;justify-content:space-between;z-index:20;">
                <div style="display:flex;flex-direction:column;gap:4px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:10px;font-weight:700;color:#0f172a;">New Chat Room</span>
                        <button id="close-create-modal" class="nis-btn" style="padding:1px 4px;">${svgIcon('xmark')}</button>
                    </div>
                    <div>
                        <div style="font-size:8px;font-weight:700;color:#0f172a;margin-bottom:1px;">Name</div>
                        <input id="modal-room-name" class="nis-input" style="width:100%;" placeholder="Room name..." />
                    </div>
                    <div style="display:flex;gap:4px;">
                        <div style="flex:1;">
                            <div style="font-size:8px;font-weight:700;color:#0f172a;margin-bottom:1px;">Limit</div>
                            <input id="modal-room-limit" type="number" min="2" max="50" class="nis-input" style="width:100%;" value="8" />
                        </div>
                        <div style="flex:1.4;">
                            <div style="font-size:8px;font-weight:700;color:#0f172a;margin-bottom:1px;">Subject</div>
                            <select id="modal-room-subject" class="nis-select" style="width:100%;">
                                ${Object.keys(SUBJECT_SETS).map(s => `<option value="${s}" ${state.selectedSubject === s ? 'selected' : ''}>${s}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>
                <div style="display:flex;gap:4px;margin-top:4px;">
                    <button id="cancel-create-modal" class="nis-btn" style="flex:1;">Cancel</button>
                    <button id="confirm-create-room" class="nis-btn nis-btn-dark" style="flex:1;">Create</button>
                </div>
            </div>
        `;

        const searchInp = viewContainer.querySelector('#search-room-inp');
        const listEl = viewContainer.querySelector('#srv-list');

        function renderRoomCards() {
            const q = state.roomSearchQuery.trim().toLowerCase();
            const filtered = state.servers.filter(s =>
                s.name.toLowerCase().includes(q) || (s.subject || '').toLowerCase().includes(q)
            );
            listEl.innerHTML = '';
            if (!filtered.length) {
                listEl.innerHTML = `<div style="font-size:9px;color:#1e293b;text-align:center;padding:10px 0;">No rooms found</div>`;
                return;
            }
            filtered.forEach(srv => {
                const count = Number.isFinite(Number(srv.members)) ? Number(srv.members) : 0;
                const limit = srv.limit || 10;
                const card = document.createElement('div');
                Object.assign(card.style, {
                    padding: '5px 7px', borderRadius: '6px', background: 'rgba(255,255,255,0.26)',
                    border: '1px solid rgba(15,23,42,0.16)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                });
                card.innerHTML = `
                    <div style="overflow:hidden;padding-right:5px;">
                        <div style="font-size:10px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${srv.name}</div>
                        <div style="font-size:8px;color:#1e293b;">${srv.subject} • ${count}/${limit}</div>
                    </div>
                    <button class="nis-btn nis-btn-dark join-srv-btn" style="padding:3px 6px;font-size:9px;">Join</button>
                `;
                card.querySelector('.join-srv-btn').onclick = () => startJoiningServer(srv);
                listEl.appendChild(card);
            });
        }

        async function fetchAndRenderRooms(q = '') {
            listEl.innerHTML = `<div style="font-size:9px;color:#1e293b;text-align:center;padding:10px 0;">Loading...</div>`;
            try {
                const data = await apiGetRooms(q);
                const rooms = Array.isArray(data.rooms) ? data.rooms : [];
                state.servers = rooms.map(r => ({
                    id: r.id,
                    name: r.name,
                    subject: r.subject || 'Science',
                    members: Number.isFinite(Number(r.members)) ? Number(r.members) : 0,
                    limit: r.limit ?? 10
                }));
            } catch (_) {
                showToast('Failed to load rooms');
            }
            renderRoomCards();
        }

        fetchAndRenderRooms(state.roomSearchQuery);

        searchInp.oninput = (e) => {
            state.roomSearchQuery = e.target.value;
            fetchAndRenderRooms(state.roomSearchQuery);
        };
        searchInp.onkeydown = (e) => e.stopPropagation();

        viewContainer.querySelector('#open-create-modal-btn').onclick = () => {
            state.showCreateModal = true;
            renderServersView();
        };
        const closeModal = () => {
            state.showCreateModal = false;
            renderServersView();
        };
        viewContainer.querySelector('#close-create-modal').onclick = closeModal;
        viewContainer.querySelector('#cancel-create-modal').onclick = closeModal;

        viewContainer.querySelector('#confirm-create-room').onclick = async () => {
            const name = viewContainer.querySelector('#modal-room-name').value.trim();
            const limit = Math.max(2, Math.min(50, parseInt(viewContainer.querySelector('#modal-room-limit').value, 10) || 8));
            const subject = viewContainer.querySelector('#modal-room-subject').value;
            if (!name) return showToast('Enter a room name');

            try {
                const data = await apiCreateRoom(name, subject, limit);
                if (data && data.room) {
                    state.selectedSubject = subject;
                    const created = {
                        id: data.room.id,
                        name: data.room.name,
                        subject: data.room.subject || subject,
                        members: Number.isFinite(Number(data.room.members)) ? Number(data.room.members) : 0,
                        limit: data.room.limit ?? limit
                    };
                    state.servers.unshift(created);
                    startJoiningServer(created);
                } else {
                    showToast((data && data.error) || 'Create failed');
                }
            } catch (_) {
                showToast('Server unreachable');
            }
        };
    }

    // INDEPENDENT COMPACT CHAT ROOM
    function scrollFeedToBottom(feedEl) {
        const target = feedEl || viewContainer.querySelector('#chat-feed');
        if (!target) return;
        requestAnimationFrame(() => {
            target.scrollTop = target.scrollHeight;
        });
    }

    function renderActiveChatRoom() {
        const subjConfig = SUBJECT_SETS[state.selectedSubject] || SUBJECT_SETS['Science'];
        if (state.pickedT && !subjConfig.types.includes(state.pickedT)) {
            state.pickedT = null;
        }

        viewContainer.style.padding = '5px';
        viewContainer.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:3px;border-bottom:1px solid rgba(15,23,42,0.16);margin-bottom:3px;gap:3px;flex-shrink:0;">
                <div style="font-size:10px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;color:#0f172a;" title="${state.activeServer.name}">
                    ${state.activeServer.name}
                </div>
                <select id="chat-role-select" class="nis-select" style="padding:1px 2px;font-size:9px;">
                    <option value="questioner" ${state.chatRole === 'questioner' ? 'selected' : ''}>Q</option>
                    <option value="answerer" ${state.chatRole === 'answerer' ? 'selected' : ''}>A</option>
                    <option value="typing" ${state.chatRole === 'typing' ? 'selected' : ''}>Chat</option>
                </select>
                <button id="leave-srv-btn" class="nis-btn nis-btn-danger" style="padding:2px 4px;font-size:8px;" title="Exit Room">${svgIcon('logout')}</button>
            </div>
            <div id="chat-feed" class="nis-scroll" style="flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:2px;padding-right:2px;margin-bottom:3px;"></div>
            <div id="chat-picker-area" style="flex-shrink:0;"></div>
            <div id="chat-bottom-controls" style="padding-top:3px;border-top:1px solid rgba(15,23,42,0.16);flex-shrink:0;"></div>
        `;

        const feed = viewContainer.querySelector('#chat-feed');
        state.messages.forEach(m => {
            const row = document.createElement('div');
            if (m.sys) {
                row.style.cssText = 'font-size:8px;color:#1e293b;text-align:center;margin:1px 0;font-weight:600;';
                row.innerText = m.text;
            } else {
                const isMe = m.sender === state.currentUser;
                row.className = 'nis-msg-line';
                row.style.textAlign = isMe ? 'right' : 'left';
                row.innerHTML = `<span style="font-weight:800;color:#0f172a;">[${m.sender}]:</span> <span>${m.text}</span>`;
            }
            feed.appendChild(row);
        });
        scrollFeedToBottom(feed);

        async function sendChatMessage(text, resetPicksAfter = false) {
            const clean = String(text || '').trim();
            if (!clean || !state.activeServer) return;
            if (resetPicksAfter) resetPickedValues();
            state.openPicker = null;
            renderActiveChatRoom();
            try {
                await apiSendMessage(state.activeServer.id, state.currentUser || 'ysf', clean);
            } catch (_) {
                showToast('Failed to send');
            }
        }

        const pickerArea = viewContainer.querySelector('#chat-picker-area');
        const bottomBox = viewContainer.querySelector('#chat-bottom-controls');

        function renderPickerBox() {
            if (!state.openPicker) {
                pickerArea.innerHTML = '';
                return;
            }

            let title = '';
            let items = [];
            let currentVal = '';
            let onPick = null;

            if (state.openPicker === 'P') {
                title = `Page (${state.pickedP || 'P'})`;
                items = Array.from({ length: 15 }, (_, i) => `P${i + 1}`);
                currentVal = state.pickedP || '';
                onPick = (v) => { state.pickedP = v; };
            } else if (state.openPicker === 'Q') {
                title = `Question (${state.pickedQ || 'Q'})`;
                items = Array.from({ length: 30 }, (_, i) => `Q${i + 1}`);
                currentVal = state.pickedQ || '';
                onPick = (v) => { state.pickedQ = v; };
            } else if (state.openPicker === 'T') {
                title = `Type (${state.pickedT || 'T'})`;
                items = subjConfig.types;
                currentVal = state.pickedT || '';
                onPick = (v) => { state.pickedT = v; };
            } else if (state.openPicker === 'S') {
                title = `Section (${state.pickedS || 'S'})`;
                items = ['S1', 'S2', 'S3', 'S4'];
                currentVal = state.pickedS || '';
                onPick = (v) => { state.pickedS = v; };
            } else if (state.openPicker === 'M') {
                title = `MCQ (${state.pickedM || 'M'})`;
                items = ['A', 'B', 'C', 'D'];
                currentVal = state.pickedM || '';
                onPick = (v) => { state.pickedM = v; };
            } else if (state.openPicker === 'TF') {
                title = `T/F (${state.pickedTF || 'F'})`;
                items = ['True', 'False'];
                currentVal = state.pickedTF || '';
                onPick = (v) => { state.pickedTF = v; };
            }

            pickerArea.innerHTML = `
                <div class="nis-picker-box">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:8px;font-weight:800;color:#0f172a;">${title}</span>
                        <button id="close-picker-btn" class="nis-btn" style="padding:1px 3px;font-size:8px;">${svgIcon('xmark')}</button>
                    </div>
                    <div class="nis-picker-grid" style="max-height:76px;overflow-y:auto;">
                        ${items.map(it => `<button class="nis-opt-btn ${currentVal === it ? 'selected' : ''}" data-val="${it}">${it}</button>`).join('')}
                    </div>
                </div>
            `;

            pickerArea.querySelector('#close-picker-btn').onclick = () => {
                state.openPicker = null;
                renderActiveChatRoom();
            };
            pickerArea.querySelectorAll('.nis-opt-btn').forEach(btn => {
                btn.onclick = () => {
                    onPick(btn.getAttribute('data-val'));
                    state.openPicker = null;
                    renderActiveChatRoom();
                };
            });
        }

        renderPickerBox();

        function togglePicker(key) {
            state.openPicker = state.openPicker === key ? null : key;
            renderActiveChatRoom();
        }

        if (state.chatRole === 'questioner') {
            const pLabel = state.pickedP || 'P';
            const qLabel = state.pickedQ || 'Q';
            const tLabel = state.pickedT || 'T';
            const sLabel = state.pickedS || 'S';

            const secBtnHtml = subjConfig.mode === 'math'
                ? `<button id="btn-pick-s" class="nis-letter-btn ${state.openPicker === 'S' ? 'active' : ''} ${state.pickedS ? 'picked' : ''}" title="Section (${sLabel})">${sLabel}</button>`
                : '';

            bottomBox.innerHTML = `
                <div style="display:flex;gap:2px;align-items:center;flex-wrap:nowrap;">
                    <button id="btn-pick-p" class="nis-letter-btn ${state.openPicker === 'P' ? 'active' : ''} ${state.pickedP ? 'picked' : ''}" title="Page (${pLabel})">${pLabel}</button>
                    <button id="btn-pick-q" class="nis-letter-btn ${state.openPicker === 'Q' ? 'active' : ''} ${state.pickedQ ? 'picked' : ''}" title="Question (${qLabel})">${qLabel}</button>
                    <button id="btn-pick-t" class="nis-letter-btn ${state.openPicker === 'T' ? 'active' : ''} ${state.pickedT ? 'picked' : ''}" title="Type (${tLabel})">${tLabel}</button>
                    ${secBtnHtml}
                    <button id="btn-q-no" class="nis-letter-btn" title="Send No">X</button>
                    <button id="btn-q-ok" class="nis-letter-btn" title="Send Okay">K</button>
                    <button id="dd-send" class="nis-btn nis-btn-dark" style="margin-left:auto;padding:3px 5px;" title="Send">${svgIcon('send')}</button>
                </div>
            `;

            bottomBox.querySelector('#btn-pick-p').onclick = () => togglePicker('P');
            bottomBox.querySelector('#btn-pick-q').onclick = () => togglePicker('Q');
            bottomBox.querySelector('#btn-pick-t').onclick = () => togglePicker('T');
            if (subjConfig.mode === 'math') {
                bottomBox.querySelector('#btn-pick-s').onclick = () => togglePicker('S');
            }
            bottomBox.querySelector('#btn-q-no').onclick = () => sendChatMessage('No', false);
            bottomBox.querySelector('#btn-q-ok').onclick = () => sendChatMessage('Okay', false);
            bottomBox.querySelector('#dd-send').onclick = () => {
                const parts = [state.pickedP, state.pickedQ, state.pickedT];
                if (subjConfig.mode === 'math') parts.push(state.pickedS);
                const chosen = parts.filter(Boolean);
                if (!chosen.length) return showToast('Pick P, Q, or T first');
                sendChatMessage(chosen.join(' • '), true);
            };
        } else if (state.chatRole === 'answerer') {
            const mLabel = state.pickedM || 'M';
            const tfLabel = state.pickedTF || 'F';

            bottomBox.innerHTML = `
                <div style="display:flex;gap:3px;align-items:center;margin-bottom:2px;">
                    <button id="btn-pick-m" class="nis-letter-btn ${state.openPicker === 'M' ? 'active' : ''} ${state.pickedM ? 'picked' : ''}" title="MCQ">${mLabel}</button>
                    <button id="btn-pick-tf" class="nis-letter-btn ${state.openPicker === 'TF' ? 'active' : ''} ${state.pickedTF ? 'picked' : ''}" title="True / False">${tfLabel}</button>
                    <button id="ans-quick-send" class="nis-btn nis-btn-dark" style="margin-left:auto;padding:2px 5px;" title="Send">${svgIcon('send')}</button>
                </div>
                <div style="display:flex;gap:3px;">
                    <input id="ans-text" class="nis-input" style="flex:1;padding:2px 5px;font-size:9px;" placeholder="Answer..." />
                    <button id="ans-send" class="nis-btn nis-btn-dark" style="padding:2px 5px;">${svgIcon('send')}</button>
                </div>
            `;
            bottomBox.querySelector('#btn-pick-m').onclick = () => togglePicker('M');
            bottomBox.querySelector('#btn-pick-tf').onclick = () => togglePicker('TF');
            const txtInp = bottomBox.querySelector('#ans-text');
            bottomBox.querySelector('#ans-quick-send').onclick = () => {
                const msg = state.pickedM || state.pickedTF || txtInp.value;
                sendChatMessage(msg, true);
            };
            bottomBox.querySelector('#ans-send').onclick = () => {
                const msg = txtInp.value || state.pickedM || state.pickedTF;
                sendChatMessage(msg, true);
            };
            txtInp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') sendChatMessage(txtInp.value, true); };
        } else {
            bottomBox.innerHTML = `
                <div style="display:flex;gap:3px;">
                    <input id="free-chat-inp" class="nis-input" style="flex:1;padding:2px 5px;font-size:9px;" placeholder="Message..." />
                    <button id="free-chat-send" class="nis-btn nis-btn-dark" style="padding:2px 5px;">${svgIcon('send')}</button>
                </div>
            `;
            const inp = bottomBox.querySelector('#free-chat-inp');
            bottomBox.querySelector('#free-chat-send').onclick = () => sendChatMessage(inp.value, false);
            inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') sendChatMessage(inp.value, false); };
        }

        viewContainer.querySelector('#chat-role-select').onchange = (e) => {
            state.chatRole = e.target.value;
            state.openPicker = null;
            renderActiveChatRoom();
        };
        viewContainer.querySelector('#leave-srv-btn').onclick = () => {
            leaveActiveServer();
            viewContainer.style.padding = '7px';
            updateDimensions();
            renderServersView();
        };
    }

    // 3. SETTINGS VIEW
    function renderSettingsView() {
        const currentCfg = SUBJECT_SETS[state.selectedSubject] || SUBJECT_SETS['Science'];
        viewContainer.innerHTML = `
            <div style="font-weight:700;font-size:11px;margin-bottom:5px;display:inline-flex;align-items:center;gap:4px;color:#0f172a;">${svgIcon('gear', 'color:#0f172a;')}Settings</div>
            <div style="font-size:9px;color:#1e293b;margin-bottom:3px;font-weight:600;">Subject:</div>
            <select id="subj-selector" class="nis-select" style="width:100%;margin-bottom:6px;padding:4px 5px;">
                ${Object.keys(SUBJECT_SETS).map(s => `<option value="${s}" ${state.selectedSubject === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            <div style="padding:5px 6px;border-radius:6px;background:rgba(255,255,255,0.26);border:1px solid rgba(15,23,42,0.16);margin-bottom:6px;font-size:9px;color:#0f172a;line-height:1.35;">
                <b>P:</b> 1–15 • <b>Q:</b> 1–30<br/>
                ${currentCfg.mode === 'math' ? '<b>S:</b> S1–S4 • ' : ''}<b>T:</b> ${currentCfg.types.join(', ')}
            </div>
            <button id="quick-hide-btn" class="nis-btn" style="width:100%;display:inline-flex;align-items:center;justify-content:center;gap:4px;margin-top:auto;">
                ${svgIcon('bell')} Hide Now (H / 3x Tap)
            </button>
        `;

        viewContainer.querySelector('#subj-selector').onchange = (e) => {
            state.selectedSubject = e.target.value;
            if (state.pickedT && !SUBJECT_SETS[state.selectedSubject].types.includes(state.pickedT)) {
                state.pickedT = null;
            }
            renderSettingsView();
            showToast(`Subject: ${state.selectedSubject}`, true);
        };

        viewContainer.querySelector('#quick-hide-btn').onclick = () => {
            setHidden(true);
        };
    }

    document.body.appendChild(root);
    updateDimensions();
    render();
})();
