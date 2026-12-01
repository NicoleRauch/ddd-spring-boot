'use strict';

// Die Rechnung liegt je nach Branch unter /api/payments oder /api/hotel.
const ENDPOINTS = {
    availability: '/api/hotel/rooms/availability',
    booking: '/api/hotel/rooms/booking',
    checkin: '/api/hotel/checkin',
    checkout: '/api/hotel/checkout',
    payment: '/api/payments',
    credit: '/api/payments/credit',
    invoice: ['/api/payments/invoice', '/api/hotel/invoice']
};

const $ = (id) => document.getElementById(id);

const ARRIVAL_IN_DAYS = 14;
const NIGHTS = 2;

// --- Gemeinsame Eingaben ---------------------------------------------------

function shiftDays(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function context() {
    return {
        customerName: $('customerName').value.trim(),
        startDate: $('startDate').value,
        endDate: $('endDate').value
    };
}

function syncMirrors() {
    const values = context();
    document.querySelectorAll('.mirror').forEach((field) => {
        field.value = values[field.dataset.mirror];
    });
}

// --- Aufrufprotokoll ------------------------------------------------------

function logCall(method, path, status, body) {
    $('log-empty').hidden = true;

    const entry = document.createElement('li');

    const head = document.createElement('div');
    head.className = 'call';

    const m = document.createElement('span');
    m.className = 'method';
    m.textContent = method;

    const p = document.createElement('span');
    p.className = 'path';
    p.textContent = path;

    const s = document.createElement('span');
    s.className = 'status ' + (status >= 200 && status < 300 ? 'ok' : 'err');
    s.textContent = status === 0 ? 'Fehler' : String(status);

    head.append(m, p, s);
    entry.append(head);

    if (body !== undefined) {
        const pre = document.createElement('pre');
        pre.textContent = typeof body === 'string' ? body : JSON.stringify(body, null, 2);
        entry.append(pre);
    }

    $('log').prepend(entry);
}

// --- HTTP ----------------------------------------------------------------

async function call(method, path, payload) {
    const options = { method };
    if (payload !== undefined) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(payload);
    }

    let response;
    try {
        response = await fetch(path, options);
    } catch (e) {
        logCall(method, path, 0, String(e));
        return { ok: false, status: 0, body: null, message: 'Server nicht erreichbar: ' + e };
    }

    const text = await response.text();
    let body = null;
    if (text) {
        try {
            body = JSON.parse(text);
        } catch {
            body = text;
        }
    }

    logCall(method, path, response.status, body === null ? undefined : body);

    return {
        ok: response.ok,
        status: response.status,
        body: body,
        message: describe(body, response.status)
    };
}

function describe(body, status) {
    if (body && typeof body === 'object') {
        return body.error || body.errorMessage || body.message || ('HTTP ' + status);
    }
    if (typeof body === 'string' && body) {
        return body;
    }
    return 'HTTP ' + status;
}

async function callFirstAvailable(key, method, payload) {
    const candidates = ENDPOINTS[key];
    for (let i = 0; i < candidates.length; i++) {
        const result = await call(method, candidates[i], payload);
        const lastCandidate = i === candidates.length - 1;
        if (result.status !== 404 || lastCandidate) {
            ENDPOINTS[key] = [candidates[i]];
            return result;
        }
    }
}

// --- Ergebnisanzeige -----------------------------------------------------

function show(action, ok, text) {
    const out = $('out-' + action);
    out.textContent = text;
    out.className = 'shown ' + (ok ? 'ok' : 'err');
}

function requireCustomer(action) {
    if (context().customerName) {
        return true;
    }
    show(action, false, 'Bitte einen Kundennamen eingeben.');
    return false;
}

function money(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n.toFixed(2) + ' EUR' : '—';
}

// Die Rechnung liefert je nach Branch den Betrag oder nur die Rechnungsnummer.
function detail(body) {
    if (body.totalAmount !== undefined && body.totalAmount !== null) {
        return ' — Summe ' + money(body.totalAmount);
    }
    if (body.invoiceId !== undefined && body.invoiceId !== null) {
        return ' — Rechnung Nr. ' + body.invoiceId;
    }
    return '';
}

// --- Die sieben Schritte -------------------------------------------------

const actions = {
    async availability() {
        const { startDate, endDate } = context();
        const query = '?startDate=' + encodeURIComponent(startDate) + '&endDate=' + encodeURIComponent(endDate);
        const r = await call('GET', ENDPOINTS.availability + query);

        if (!r.ok) {
            return show('availability', false, r.message);
        }
        show('availability', r.body.available,
            r.body.available
                ? 'Zimmer frei, Preis ' + money(r.body.price)
                : 'Kein Zimmer frei in diesem Zeitraum.');

        if (r.body.available) {
            $('amount').value = r.body.price;
        }
    },

    async booking() {
        if (!requireCustomer('booking')) return;
        const r = await call('POST', ENDPOINTS.booking, context());
        show('booking', r.ok, r.message);
    },

    async checkin() {
        if (!requireCustomer('checkin')) return;
        const { customerName, startDate } = context();
        const r = await call('POST', ENDPOINTS.checkin, { customerName, startDate });

        if (!r.ok) {
            return show('checkin', false, r.message);
        }
        const rooms = r.body.roomNumbers || [];
        show('checkin', true, r.message + (rooms.length ? ' — Zimmer ' + rooms.join(', ') : ''));

        if (rooms.length) {
            $('roomNumber').value = rooms[0];
            $('roomNumbers').value = rooms.join(', ');
        }
    },

    async payment() {
        if (!requireCustomer('payment')) return;
        const r = await call('POST', ENDPOINTS.payment, {
            customerName: context().customerName,
            amount: Number($('amount').value)
        });

        if (!r.ok) {
            return show('payment', false, r.message);
        }
        show('payment', true, r.message + ' — Guthaben ' + money(r.body.remainingCredit));
    },

    async credit() {
        if (!requireCustomer('credit')) return;
        const path = ENDPOINTS.credit + '/' + encodeURIComponent(context().customerName);
        const r = await call('GET', path);

        if (!r.ok || r.body.errorMessage) {
            return show('credit', false, r.message);
        }
        show('credit', true, 'Restguthaben ' + money(r.body.credit));
    },

    async invoice() {
        if (!requireCustomer('invoice')) return;
        const rooms = $('roomNumbers').value.split(',').map((s) => s.trim()).filter(Boolean);
        if (!rooms.length) {
            return show('invoice', false, 'Bitte mindestens eine Zimmernummer angeben.');
        }

        const r = await callFirstAvailable('invoice', 'POST', {
            customerName: context().customerName,
            endDate: context().endDate,
            roomNumbers: rooms
        });

        if (!r.ok) {
            return show('invoice', false, r.message);
        }
        show('invoice', true, r.message + detail(r.body));
    },

    async checkout() {
        if (!requireCustomer('checkout')) return;
        const roomNumber = $('roomNumber').value.trim();
        if (!roomNumber) {
            return show('checkout', false, 'Bitte eine Zimmernummer angeben.');
        }

        const r = await call('POST', ENDPOINTS.checkout, {
            customerName: context().customerName,
            roomNumber: roomNumber,
            endDate: context().endDate
        });
        show('checkout', r.ok, r.message);
    }
};

// --- Verdrahtung ---------------------------------------------------------

$('startDate').value = shiftDays(ARRIVAL_IN_DAYS);
$('endDate').value = shiftDays(ARRIVAL_IN_DAYS + NIGHTS);
syncMirrors();

['customerName', 'startDate', 'endDate'].forEach((id) => {
    $(id).addEventListener('input', syncMirrors);
});

document.querySelectorAll('button[data-action]').forEach((button) => {
    button.addEventListener('click', async () => {
        const action = button.dataset.action;
        button.disabled = true;
        try {
            await actions[action]();
        } finally {
            button.disabled = false;
        }
    });
});

$('clear-log').addEventListener('click', () => {
    $('log').replaceChildren();
    $('log-empty').hidden = false;
});
