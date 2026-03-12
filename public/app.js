// ─── Territory Flags ───
const TERRITORY_FLAGS = {
    USA:'🇺🇸',GBR:'🇬🇧',CAN:'🇨🇦',AUS:'🇦🇺',DEU:'🇩🇪',FRA:'🇫🇷',JPN:'🇯🇵',CHN:'🇨🇳',
    KOR:'🇰🇷',IND:'🇮🇳',BRA:'🇧🇷',MEX:'🇲🇽',ITA:'🇮🇹',ESP:'🇪🇸',NLD:'🇳🇱',SWE:'🇸🇪',
    TUR:'🇹🇷',SAU:'🇸🇦',ARE:'🇦🇪',RUS:'🇷🇺',CHE:'🇨🇭',NZL:'🇳🇿',SGP:'🇸🇬',HKG:'🇭🇰',
    TWN:'🇹🇼',THA:'🇹🇭',IDN:'🇮🇩',VNM:'🇻🇳',PHL:'🇵🇭',MYS:'🇲🇾',ZAF:'🇿🇦',NGA:'🇳🇬',
    EGY:'🇪🇬',POL:'🇵🇱',CZE:'🇨🇿',HUN:'🇭🇺',ROU:'🇷🇴',NOR:'🇳🇴',DNK:'🇩🇰',FIN:'🇫🇮',
    AUT:'🇦🇹',BEL:'🇧🇪',PRT:'🇵🇹',GRC:'🇬🇷',IRL:'🇮🇪',ISR:'🇮🇱',ARG:'🇦🇷',CHL:'🇨🇱',
    COL:'🇨🇴',PER:'🇵🇪',QAT:'🇶🇦',KWT:'🇰🇼',OMN:'🇴🇲',BHR:'🇧🇭',JOR:'🇯🇴',LBN:'🇱🇧',
    PAK:'🇵🇰',BGD:'🇧🇩',LKA:'🇱🇰',NPL:'🇳🇵',KHM:'🇰🇭',LAO:'🇱🇦',MMR:'🇲🇲',UKR:'🇺🇦',
    KAZ:'🇰🇿',UZB:'🇺🇿',HRV:'🇭🇷',SVK:'🇸🇰',SVN:'🇸🇮',BGR:'🇧🇬',SRB:'🇷🇸',LTU:'🇱🇹',
    LVA:'🇱🇻',EST:'🇪🇪',LUX:'🇱🇺',MLT:'🇲🇹',CYP:'🇨🇾',ISL:'🇮🇸',KEN:'🇰🇪',TZA:'🇹🇿',
    UGA:'🇺🇬',GHA:'🇬🇭',MOZ:'🇲🇿',CMR:'🇨🇲',SEN:'🇸🇳',CIV:'🇨🇮',MDG:'🇲🇬',MUS:'🇲🇺',
    BOL:'🇧🇴',ECU:'🇪🇨',URY:'🇺🇾',PRY:'🇵🇾',VEN:'🇻🇪',GTM:'🇬🇹',HND:'🇭🇳',SLV:'🇸🇻',
    NIC:'🇳🇮',CRI:'🇨🇷',PAN:'🇵🇦',DOM:'🇩🇴',JAM:'🇯🇲',TTO:'🇹🇹',BHS:'🇧🇸',BRB:'🇧🇧',
    GUY:'🇬🇾',SUR:'🇸🇷',BLZ:'🇧🇿',MNG:'🇲🇳',MAC:'🇲🇴',BRN:'🇧🇳',FJI:'🇫🇯',
    // Additional territories
    AGO:'🇦🇴',AIA:'🇦🇮',ALB:'🇦🇱',ATG:'🇦🇬',AZE:'🇦🇿',BEN:'🇧🇯',BFA:'🇧🇫',
    BMU:'🇧🇲',BWA:'🇧🇼',BLR:'🇧🇾',CAF:'🇨🇫',COG:'🇨🇬',CPV:'🇨🇻',CYM:'🇰🇾',
    DMA:'🇩🇲',DZA:'🇩🇿',GAB:'🇬🇦',GEO:'🇬🇪',GIN:'🇬🇳',GNB:'🇬🇼',GRD:'🇬🇩',
    KGZ:'🇰🇬',KNA:'🇰🇳',LBR:'🇱🇷',LCA:'🇱🇨',LSO:'🇱🇸',MDA:'🇲🇩',MDV:'🇲🇻',
    MHL:'🇲🇭',MLI:'🇲🇱',MNE:'🇲🇪',MKD:'🇲🇰',MSR:'🇲🇸',MWI:'🇲🇼',NAM:'🇳🇦',
    NER:'🇳🇪',PNG:'🇵🇬',RWA:'🇷🇼',SLB:'🇸🇧',SLE:'🇸🇱',STP:'🇸🇹',SWZ:'🇸🇿',
    SYC:'🇸🇨',TCA:'🇹🇨',TCD:'🇹🇩',TGO:'🇹🇬',TJK:'🇹🇯',TKM:'🇹🇲',TON:'🇹🇴',
    TUN:'🇹🇳',VCT:'🇻🇨',VGB:'🇻🇬',VUT:'🇻🇺',YEM:'🇾🇪',ZMB:'🇿🇲',ZWE:'🇿🇼',
    XKS:'🇽🇰',ARM:'🇦🇲',BIH:'🇧🇦',CUW:'🇨🇼',FSM:'🇫🇲',GUM:'🇬🇺',HTI:'🇭🇹',IRQ:'🇮🇶',
    LBY:'🇱🇾',PLW:'🇵🇼',SXM:'🇸🇽',VIR:'🇻🇮',ABW:'🇦🇼',AFG:'🇦🇫',AND:'🇦🇩',
    BDI:'🇧🇮',COD:'🇨🇩',COM:'🇰🇲',ERI:'🇪🇷',ETH:'🇪🇹',GMB:'🇬🇲',GNQ:'🇬🇶',
    LIE:'🇱🇮',MCO:'🇲🇨',MRT:'🇲🇷',NRU:'🇳🇷',PSE:'🇵🇸',SMR:'🇸🇲',SOM:'🇸🇴',
    SSD:'🇸🇸',SDN:'🇸🇩',WSM:'🇼🇸',
};

function getFlag(territoryId) {
    return TERRITORY_FLAGS[territoryId] || '🏳️';
}

// ─── State ───
let currentApp = null;
let appsData = [];

// ─── DOM ───
const setupScreen = document.getElementById('setupScreen');
const dashboard = document.getElementById('dashboard');
const configForm = document.getElementById('configForm');
const setupError = document.getElementById('setupError');

// ─── Init ───
checkConfig();

async function checkConfig() {
    try {
        const res = await fetch('/api/config/status');
        const data = await res.json();
        if (data.configured) {
            showDashboard();
            loadApps();
        }
    } catch {}
}

// ─── Setup / Auth ───
configForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const issuerId = document.getElementById('issuerId').value.trim();
    const keyId = document.getElementById('keyId').value.trim();
    const fileInput = document.getElementById('p8File');

    if (!fileInput.files.length) {
        showSetupError('Please select your .p8 private key file.');
        return;
    }

    const connectBtn = document.getElementById('connectBtn');
    connectBtn.disabled = true;
    connectBtn.textContent = 'Connecting...';
    hideSetupError();

    try {
        const privateKey = await fileInput.files[0].text();
        const res = await fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ issuerId, keyId, privateKey }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to connect');

        showDashboard();
        loadApps();
    } catch (err) {
        showSetupError(err.message);
    } finally {
        connectBtn.disabled = false;
        connectBtn.textContent = 'Connect to App Store Connect';
    }
});

// File drop UX
const fileDrop = document.getElementById('fileDrop');
const fileInput = document.getElementById('p8File');
const fileLabel = document.getElementById('fileLabel');

fileDrop.addEventListener('dragover', (e) => { e.preventDefault(); fileDrop.classList.add('dragover'); });
fileDrop.addEventListener('dragleave', () => fileDrop.classList.remove('dragover'));
fileDrop.addEventListener('drop', (e) => {
    e.preventDefault();
    fileDrop.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        onFileSelected();
    }
});
fileInput.addEventListener('change', onFileSelected);

function onFileSelected() {
    if (fileInput.files.length) {
        const fileName = fileInput.files[0].name;
        fileLabel.textContent = fileName;
        fileDrop.classList.add('has-file');

        // Auto-extract Key ID from filename (e.g. "AuthKey_2X9R4HXF34.p8")
        const keyIdInput = document.getElementById('keyId');
        const match = fileName.replace(/\.p8$/i, '').split('_');
        if (match.length >= 2) {
            const extractedKeyId = match[match.length - 1];
            if (extractedKeyId && /^[A-Z0-9]{8,12}$/i.test(extractedKeyId)) {
                keyIdInput.value = extractedKeyId;
                keyIdInput.dispatchEvent(new Event('input'));
            }
        }
    }
}

// Disconnect
document.getElementById('disconnectBtn').addEventListener('click', async () => {
    await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ issuerId: '', keyId: '', privateKey: '' }),
    });
    dashboard.classList.add('hidden');
    setupScreen.classList.remove('hidden');
    configForm.reset();
    fileLabel.textContent = 'Drop your .p8 file here or click to browse';
    fileDrop.classList.remove('has-file');
});

// ─── Dashboard ───
function showDashboard() {
    setupScreen.classList.add('hidden');
    dashboard.classList.remove('hidden');
}

async function loadApps() {
    const loading = document.getElementById('dashLoading');
    const error = document.getElementById('dashError');
    const section = document.getElementById('appsSection');

    loading.classList.remove('hidden');
    error.classList.add('hidden');
    section.classList.add('hidden');
    document.getElementById('subsSection').classList.add('hidden');

    try {
        const data = await appleGet('/v1/apps?fields[apps]=name,bundleId,sku&limit=200');
        appsData = data.data || [];

        document.getElementById('appCount').textContent = `${appsData.length} app${appsData.length !== 1 ? 's' : ''}`;

        const list = document.getElementById('appsList');
        list.innerHTML = appsData.map((app) => `
            <div class="app-card" onclick="selectApp('${app.id}')">
                <div class="app-card-icon">${(app.attributes.name || '?')[0].toUpperCase()}</div>
                <div class="app-card-body">
                    <div class="app-card-name">${esc(app.attributes.name)}</div>
                    <div class="app-card-bundle">${esc(app.attributes.bundleId)}</div>
                </div>
                <svg class="app-card-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4l4 4-4 4"/></svg>
            </div>
        `).join('');

        section.classList.remove('hidden');
    } catch (err) {
        document.getElementById('dashErrorText').textContent = err.message;
        error.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
    }
}

// ─── App Detail & Subscriptions ───
async function selectApp(appId) {
    currentApp = appsData.find((a) => a.id === appId);
    if (!currentApp) return;

    document.getElementById('appsSection').classList.add('hidden');
    const subsSection = document.getElementById('subsSection');
    subsSection.classList.remove('hidden');

    // Header
    document.getElementById('appDetailHeader').innerHTML = `
        <div class="app-card-icon lg">${currentApp.attributes.name[0].toUpperCase()}</div>
        <div>
            <div class="detail-title">${esc(currentApp.attributes.name)}</div>
            <div class="app-card-bundle">${esc(currentApp.attributes.bundleId)}</div>
        </div>
    `;

    document.getElementById('subsLoading').classList.remove('hidden');
    document.getElementById('subsContent').classList.add('hidden');

    try {
        const groupsData = await appleGet(`/v1/apps/${appId}/subscriptionGroups?fields[subscriptionGroups]=referenceName&limit=200`);
        const groups = groupsData.data || [];

        document.getElementById('subsLoading').classList.add('hidden');
        document.getElementById('subsContent').classList.remove('hidden');

        if (groups.length === 0) {
            document.getElementById('subsEmpty').classList.remove('hidden');
            document.getElementById('subGroups').innerHTML = '';
            return;
        }

        document.getElementById('subsEmpty').classList.add('hidden');

        const groupsHtml = [];
        for (const group of groups) {
            const subsData = await appleGet(
                `/v1/subscriptionGroups/${group.id}/subscriptions?fields[subscriptions]=name,productId,state,subscriptionPeriod,groupLevel&limit=200`
            );
            const subs = subsData.data || [];

            groupsHtml.push(`
                <div>
                    <div class="sub-group-header">
                        <div class="sub-group-title">${esc(group.attributes.referenceName || 'Subscription Group')}</div>
                        <span class="sub-group-count">${subs.length} subscription${subs.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div class="sub-list">
                        ${subs.map((sub) => renderSubscription(sub)).join('')}
                    </div>
                </div>
            `);
        }

        document.getElementById('subGroups').innerHTML = groupsHtml.join('');
    } catch (err) {
        document.getElementById('subsLoading').classList.add('hidden');
        document.getElementById('subsContent').classList.remove('hidden');
        document.getElementById('subGroups').innerHTML = `<div class="loading-state"><p style="color:#ef4444">${esc(err.message)}</p></div>`;
    }
}

function renderSubscription(sub) {
    const attr = sub.attributes;
    const periodLabel = formatPeriod(attr.subscriptionPeriod);
    const isApproved = attr.state === 'APPROVED';

    return `
        <div class="sub-card">
            <div class="sub-header">
                <div class="sub-header-info">
                    <div class="sub-name">${esc(attr.name || attr.productId)}</div>
                    <div class="sub-id">${esc(attr.productId)}</div>
                </div>
                <span class="sub-badge ${isApproved ? 'green' : ''}">${esc(attr.state || 'Unknown')}</span>
            </div>
            <div class="sub-meta">
                ${periodLabel ? `<span class="sub-badge">${periodLabel}</span>` : ''}
                ${attr.groupLevel != null ? `<span class="sub-badge">Level ${attr.groupLevel}</span>` : ''}
            </div>
            <div class="sub-prices" id="prices-${sub.id}">
                <div class="sub-prices-header">
                    <span class="sub-prices-label">Pricing</span>
                    <div class="sub-prices-actions">
                        <button class="btn-outline" onclick="loadPrices('${sub.id}')">Load Prices</button>
                        <button class="btn-primary" onclick="openPriceChange('${sub.id}', '${esc(attr.name || attr.productId)}')">Change Price</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ─── Load Current Prices ───
async function loadPrices(subId) {
    const container = document.getElementById(`prices-${subId}`);

    // Remove existing table if any
    const existing = container.querySelector('.table-wrap');
    if (existing) existing.remove();
    const existingCount = container.querySelector('.table-count');
    if (existingCount) existingCount.remove();

    const loadingEl = document.createElement('div');
    loadingEl.className = 'inline-loader';
    loadingEl.innerHTML = '<div class="spinner spinner-sm"></div> Loading prices...';
    container.appendChild(loadingEl);

    try {
        const data = await appleGetAll(
            `/v1/subscriptions/${subId}/prices?include=subscriptionPricePoint,territory&limit=200`
        );

        const prices = data.data || [];
        const included = data.included || [];

        const pricePoints = {};
        const territories = {};
        for (const item of included) {
            if (item.type === 'subscriptionPricePoints') pricePoints[item.id] = item;
            if (item.type === 'territories') territories[item.id] = item;
        }

        loadingEl.remove();

        if (prices.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'table-count';
            empty.textContent = 'No prices set yet.';
            container.appendChild(empty);
            return;
        }

        const rows = prices.map((price) => {
            const ppId = price.relationships?.subscriptionPricePoint?.data?.id;
            const tId = price.relationships?.territory?.data?.id;
            const pp = pricePoints[ppId];
            const territory = territories[tId];

            return {
                territoryId: tId || '—',
                territoryName: territory?.attributes?.name || tId || '—',
                flag: getFlag(tId),
                price: pp?.attributes?.customerPrice || '—',
                proceeds: pp?.attributes?.proceeds || '—',
                currency: territory?.attributes?.currency || '',
            };
        });

        rows.sort((a, b) => a.territoryName.localeCompare(b.territoryName));

        const countEl = document.createElement('div');
        countEl.className = 'table-count';
        countEl.textContent = `${rows.length} territories`;
        container.appendChild(countEl);

        const wrap = document.createElement('div');
        wrap.className = 'table-wrap';
        wrap.innerHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Territory</th>
                        <th>Price</th>
                        <th>Proceeds</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows.map((r) => `
                        <tr>
                            <td>${r.flag} ${esc(r.territoryName)}</td>
                            <td class="mono bold">${esc(r.currency)} ${fmtPrice(r.price, r.currency)}</td>
                            <td class="mono dim">${esc(r.currency)} ${fmtPrice(r.proceeds, r.currency)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        container.appendChild(wrap);
    } catch (err) {
        loadingEl.remove();
        const errEl = document.createElement('p');
        errEl.style.cssText = 'color:#ef4444;font-size:12px;padding:8px 0';
        errEl.textContent = err.message;
        container.appendChild(errEl);
    }
}

// ─── Live Exchange Rates ───
let exchangeRates = null;

// Fallback rates for currencies not covered by frankfurter.app
// Approximate rates as of early 2026 — used only when live rates unavailable
const FALLBACK_RATES = {
    USD: 1, AED: 3.67, AFN: 70, ALL: 95, AMD: 390, ANG: 1.80, AOA: 920,
    ARS: 900, AWG: 1.80, AZN: 1.70, BAM: 1.80, BBD: 2.0, BDT: 120,
    BGN: 1.80, BHD: 0.376, BIF: 2900, BMD: 1, BND: 1.35, BOB: 6.90,
    BSD: 1, BTN: 83, BWP: 13.5, BYN: 3.30, BZD: 2.0, CDF: 2800,
    CLP: 950, COP: 4100, CRC: 510, CUP: 24, CVE: 101, DJF: 178,
    DOP: 59, DZD: 135, EGP: 50, ERN: 15, ETB: 57, FJD: 2.25,
    GEL: 2.70, GHS: 15, GIP: 0.79, GMD: 68, GNF: 8600, GTQ: 7.75,
    GYD: 209, HNL: 25, HTG: 132, IQD: 1310, IRR: 42000, ISK: 137,
    JMD: 155, JOD: 0.709, KES: 130, KGS: 89, KHR: 4100, KMF: 453,
    KWD: 0.308, KYD: 0.83, KZT: 470, LAK: 21000, LBP: 89500, LKR: 310,
    LRD: 192, LSL: 18.2, LYD: 4.85, MAD: 10, MDL: 17.8, MGA: 4550,
    MKD: 57, MMK: 2100, MNT: 3400, MOP: 8.05, MRU: 39.5, MUR: 46,
    MVR: 15.4, MWK: 1740, MXN: 17.2, MYR: 4.45, MZN: 64, NAD: 18.2,
    NGN: 1550, NIO: 37, NOK: 10.8, NPR: 133, NZD: 1.64, OMR: 0.385,
    PAB: 1, PEN: 3.72, PGK: 3.93, PHP: 56, PKR: 280, PLN: 4.0,
    PYG: 7500, QAR: 3.64, RON: 4.58, RSD: 108, RUB: 92, RWF: 1350,
    SAR: 3.75, SBD: 8.50, SCR: 14, SDG: 600, SEK: 10.4, SGD: 1.34,
    SHP: 0.79, SLE: 22.5, SOS: 570, SRD: 36, SSP: 130, STN: 22.5,
    SVC: 8.75, SYP: 13000, SZL: 18.2, THB: 35, TJS: 10.9, TMT: 3.50,
    TND: 3.12, TOP: 2.37, TRY: 36, TTD: 6.80, TWD: 32, TZS: 2650,
    UAH: 41, UGX: 3750, UYU: 42, UZS: 12800, VES: 40, VND: 25300,
    VUV: 120, WST: 2.77, XAF: 605, XCD: 2.70, XOF: 605, XPF: 110,
    YER: 250, ZAR: 18.2, ZMW: 27, ZWL: 14000,
};

async function loadExchangeRates() {
    if (exchangeRates) return exchangeRates;
    try {
        const res = await fetch('https://api.frankfurter.app/latest?from=USD');
        const data = await res.json();
        exchangeRates = { ...FALLBACK_RATES, ...(data.rates || {}) };
        exchangeRates.USD = 1;
        return exchangeRates;
    } catch (err) {
        console.error('Failed to load live rates, using fallback', err);
        exchangeRates = { ...FALLBACK_RATES };
        return exchangeRates;
    }
}

// ─── Charm Pricing Engine ───
// Barrier-aware charm pricing: prices land just BELOW psychological
// barriers (199.90 not 204.90, 9,900 not 10,000, 298 not 310)
const CHARM_RULES = {
    // .99 endings
    USD: { endings: [.99] },
    EUR: { endings: [.99] },
    GBP: { endings: [.99] },
    CAD: { endings: [.99] },
    AUD: { endings: [.99] },
    NZD: { endings: [.99] },
    SGD: { endings: [.98] },
    ZAR: { endings: [.99] },
    PLN: { endings: [.99] },
    RON: { endings: [.99] },
    EGP: { endings: [.99] },
    TRY: { endings: [.99] },
    AED: { endings: [.99] },
    SAR: { endings: [.99] },
    QAR: { endings: [.99] },

    // .90 endings
    CHF: { endings: [.90, .00] },
    ILS: { endings: [.90] },
    MYR: { endings: [.90] },
    PEN: { endings: [.90] },
    BRL: { endings: [.90] },

    // Round to 10
    HKD: { endings: [8, 0], roundTo: 10 },  // 8 first — HK lucky number
    MXN: { endings: [0], roundTo: 10 },
    THB: { endings: [0], roundTo: 10 },
    TWD: { endings: [0], roundTo: 10 },
    PHP: { endings: [0], roundTo: 10 },
    RUB: { endings: [0], roundTo: 10 },
    CZK: { endings: [0], roundTo: 10 },
    PKR: { endings: [0], roundTo: 100 },

    // Round to 100
    JPY: { endings: [80, 0], roundTo: 100 },  // 80 first — ¥X,980 style
    HUF: { endings: [0], roundTo: 100 },
    INR: { endings: [0], roundTo: 100 },
    NGN: { endings: [0], roundTo: 100 },
    CLP: { endings: [0], roundTo: 100 },
    LKR: { endings: [0], roundTo: 100 },

    // Round to 1000
    KRW: { endings: [0], roundTo: 1000 },
    IDR: { endings: [0], roundTo: 1000 },
    VND: { endings: [0], roundTo: 1000 },
    COP: { endings: [0], roundTo: 1000 },
    KZT: { endings: [0], roundTo: 1000 },
    TZS: { endings: [0], roundTo: 1000 },
    UGX: { endings: [0], roundTo: 1000 },
    MMK: { endings: [0], roundTo: 1000 },

    // Nordic — 9-ending
    SEK: { endings: [9], roundTo: 10 },
    NOK: { endings: [9], roundTo: 10 },
    DKK: { endings: [9], roundTo: 10 },
};

function findBestCharmPrice(rawPrice, currency) {
    const rule = CHARM_RULES[currency];
    const price = parseFloat(rawPrice);
    if (isNaN(price) || price <= 0) return price;

    let endings, roundTo;

    if (rule && rule.roundTo) {
        endings = rule.endings;
        roundTo = rule.roundTo;
    } else if (rule) {
        endings = rule.endings;
        if (price >= 5000) { endings = [0, 9]; roundTo = 100; }
        else if (price >= 500) { endings = [9, 0]; roundTo = 10; }
        else roundTo = 1;
    } else {
        // No rule — smart defaults
        if (price >= 50000) { endings = [0]; roundTo = 10000; }
        else if (price >= 5000) { endings = [0]; roundTo = 1000; }
        else if (price >= 500) { endings = [0, 9]; roundTo = 100; }
        else if (price >= 50) { endings = [0, 9]; roundTo = 10; }
        else { endings = [.99]; roundTo = 1; }
    }

    // Generate candidates in a wide range
    const unit = roundTo;
    const base = Math.floor(price / unit) * unit;
    const candidates = new Set();
    const range = unit >= 10 ? 8 : 12;
    for (let off = -range; off <= range; off++) {
        const b = base + off * unit;
        if (b <= 0) continue;
        for (const e of endings) {
            const c = b + e;
            if (c > 0) candidates.add(c);
        }
    }

    // Barrier interval: the "round number" people notice
    // e.g. for roundTo=1 → barriers at 10, for roundTo=10 → at 100, etc.
    const barrier = unit * 10;

    // Score candidates: distance + psychological barrier awareness
    const maxDist = price * 0.15; // only consider within 15%
    const scored = [...candidates]
        .filter(c => Math.abs(c - price) <= maxDist)
        .map(c => ({ price: c, score: charmScore(c, price, barrier) }));

    if (scored.length) {
        scored.sort((a, b) => a.score - b.score);
        return scored[0].price;
    }

    // Fallback: just closest
    return [...candidates].sort((a, b) => Math.abs(a - price) - Math.abs(b - price))[0] || price;
}

// Lower score = better charm price
function charmScore(candidate, rawPrice, barrier) {
    const dist = Math.abs(candidate - rawPrice) / rawPrice; // relative distance

    const mod = candidate % barrier;
    const belowNext = barrier - mod; // how far below the next barrier

    // BONUS: price sits just below a barrier (e.g. 199.90, 9,900, 298)
    // These are the "mall prices" — they feel like deals
    if (belowNext > 0 && belowNext <= barrier * 0.12) {
        return dist * 0.15;
    }

    // PENALTY: price sits just above a barrier (e.g. 204, 10,100, 310)
    // These feel expensive — the shopper already "rounded up" mentally
    if (mod > 0 && mod <= barrier * 0.12) {
        return dist + 0.12;
    }

    return dist;
}

function convertUSD(amountUSD, targetCurrency, rates) {
    if (!rates || !rates[targetCurrency]) return null;
    return amountUSD * rates[targetCurrency];
}

// Format price with proper separators — no decimals for large-unit currencies
function fmtPrice(val, currency) {
    const n = parseFloat(val);
    if (isNaN(n)) return val;
    const noDecimal = ['JPY','KRW','IDR','VND','CLP','COP','HUF','ISK','TWD','PKR','LKR','KZT','UZS','MMK','KHR','LAK','MNG','RWF','UGX','TZS','NGN','PYG','VES'];
    if (noDecimal.includes(currency) || (n >= 100 && n % 1 === 0)) {
        return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ─── Price Change Modal ───
// State: only what we need
let currentSubId = null;
let currentPrices = {};   // { territoryId: { price, currency, name } }
let appleCut = 0.30;

// ──────────────────────────────────────────────────────────────
// STEP 1: Open modal → load current prices (ONE call)
// ──────────────────────────────────────────────────────────────
async function openPriceChange(subId, subName) {
    currentSubId = subId;
    currentPrices = {};

    const modal = document.getElementById('priceModal');
    const title = document.getElementById('priceModalTitle');
    const body = document.getElementById('priceModalBody');

    title.textContent = `Change Price — ${subName}`;
    body.innerHTML = `
        <div id="priceLoading" class="loading-state" style="padding:40px 24px">
            <div class="spinner"></div><p>Loading current prices...</p>
        </div>
        <div id="stepInput" class="hidden"></div>
        <div id="stepPreview" class="hidden"></div>
        <div id="stepResult" class="hidden"></div>
    `;
    modal.classList.remove('hidden');

    try {
        // ONE paginated call to get all current prices
        const data = await appleGetAll(
            `/v1/subscriptions/${subId}/prices?include=subscriptionPricePoint,territory&limit=200`
        );
        const ppMap = {}, tMap = {};
        for (const item of (data.included || [])) {
            if (item.type === 'subscriptionPricePoints') ppMap[item.id] = item;
            if (item.type === 'territories') tMap[item.id] = item;
        }
        for (const p of (data.data || [])) {
            const ppId = p.relationships?.subscriptionPricePoint?.data?.id;
            const tId = p.relationships?.territory?.data?.id;
            const pp = ppMap[ppId], t = tMap[tId];
            if (tId && pp) {
                currentPrices[tId] = {
                    price: parseFloat(pp.attributes.customerPrice),
                    currency: t?.attributes?.currency || 'USD',
                    name: t?.attributes?.name || tId,
                };
            }
        }

        // Also load exchange rates
        await loadExchangeRates();

        showInputStep();
    } catch (err) {
        document.getElementById('priceLoading').innerHTML = `
            <p style="color:#ef4444">${esc(err.message)}</p>
            <button class="btn-primary text-xs" onclick="closePriceModal()">Close</button>
        `;
    }
}

// ──────────────────────────────────────────────────────────────
// STEP 2: Show price input form
// ──────────────────────────────────────────────────────────────
function showInputStep() {
    document.getElementById('priceLoading').classList.add('hidden');
    document.getElementById('stepPreview').classList.add('hidden');
    document.getElementById('stepResult').classList.add('hidden');
    const el = document.getElementById('stepInput');
    el.classList.remove('hidden');
    el.innerHTML = `
        <p style="color:#a1a1aa;font-size:13px;margin-bottom:16px">
            Enter your base USD price. Smart charm pricing calculates the best price for every currency.
        </p>
        <div class="price-input-wrap">
            <span class="symbol">$</span>
            <input type="text" inputmode="decimal" id="basePriceInput" placeholder="39.99"
                oninput="this.value = this.value.replace(/[^0-9.]/g, '')">
        </div>
        <div class="qp-grid">
            ${[0.99,1.99,2.99,4.99,9.99,14.99,19.99,29.99,39.99,49.99,79.99,99.99].map(p =>
                `<button class="qp-btn" onclick="document.getElementById('basePriceInput').value=${p}">$${p}</button>`
            ).join('')}
        </div>
        <div class="option-row">
            <input type="checkbox" id="preservePrice" checked>
            <div>
                <label for="preservePrice">Preserve current price for existing subscribers</label>
                <div class="hint">New subscribers only get the new price</div>
            </div>
        </div>
        <div class="option-row">
            <span style="font-size:13px;color:#a1a1aa;white-space:nowrap">Apple Cut</span>
            <div style="display:flex;gap:4px;margin-left:auto">
                <button class="qp-btn commission-btn ${appleCut===0.15?'active':''}" onclick="appleCut=0.15;document.querySelectorAll('.commission-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">15%</button>
                <button class="qp-btn commission-btn ${appleCut===0.30?'active':''}" onclick="appleCut=0.30;document.querySelectorAll('.commission-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">30%</button>
            </div>
        </div>
        <div class="option-row">
            <span style="font-size:13px;color:#a1a1aa;white-space:nowrap">Effective Date</span>
            <div style="margin-left:auto">
                <input type="date" id="scheduledDate"
                    style="background:#09090b;border:1px solid #1e1e22;border-radius:6px;color:#fafafa;font-size:12px;padding:3px 8px;font-family:'SF Mono',monospace;cursor:pointer"
                    value="${tomorrowStr()}" min="${todayStr()}" onkeydown="return false">
            </div>
        </div>
        <div class="hint" style="color:#71717a;font-size:11px;margin:-8px 0 12px">
            Date when new prices take effect (use today for immediate)
        </div>
        <div class="actions-row">
            <button class="btn-ghost" onclick="closePriceModal()">Cancel</button>
            <button class="btn-primary" id="previewBtn" onclick="showPreview()">Preview Prices</button>
        </div>
    `;
}

function todayStr() {
    return new Date().toISOString().split('T')[0];
}

function tomorrowStr() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
}

// ──────────────────────────────────────────────────────────────
// STEP 3: Preview — charm pricing with exchange rates, instant
// ──────────────────────────────────────────────────────────────
let previewRows = [];
let savedBasePrice = 0;
let savedStartDate = '';
let savedPreservePrice = true;

function showPreview() {
    const basePrice = parseFloat(document.getElementById('basePriceInput').value);
    if (!basePrice || basePrice <= 0) { showToast('Enter a valid price', 'error'); return; }

    // Save form values
    const dateEl = document.getElementById('scheduledDate');
    const preserveEl = document.getElementById('preservePrice');
    savedBasePrice = basePrice;
    savedStartDate = (dateEl && dateEl.value) ? dateEl.value : tomorrowStr();
    savedPreservePrice = preserveEl ? preserveEl.checked : true;

    const rates = exchangeRates || {};
    previewRows = [];

    for (const [tId, cur] of Object.entries(currentPrices)) {
        const currency = cur.currency;

        // Convert base USD → local currency via exchange rate
        // NO special cases — every currency goes through rates
        let converted;
        if (currency === 'USD' || currency === 'EUR') {
            converted = basePrice;
        } else if (rates[currency]) {
            converted = basePrice * rates[currency];
        } else {
            converted = null;
        }

        // Apply charm pricing to get a beautiful target
        const newPrice = converted != null
            ? findBestCharmPrice(converted, currency)
            : cur.price; // no rate available → keep current

        const diff = Math.abs(cur.price - newPrice);
        const threshold = cur.price > 100 ? 1 : 0.01;

        previewRows.push({
            tId, name: cur.name, flag: getFlag(tId), currency,
            currentPrice: cur.price, newPrice,
            changed: diff > threshold,
        });
    }

    // Sort: changed first, then alphabetical
    previewRows.sort((a, b) => {
        if (a.changed !== b.changed) return a.changed ? -1 : 1;
        return a.name.localeCompare(b.name);
    });

    const changed = previewRows.filter(r => r.changed);
    const unchanged = previewRows.filter(r => !r.changed);

    document.getElementById('stepInput').classList.add('hidden');
    const el = document.getElementById('stepPreview');
    el.classList.remove('hidden');
    el.innerHTML = `
        <div class="preview-header">
            <div>
                <div class="preview-title">Smart Pricing Preview</div>
                <div class="preview-subtitle">
                    Base: <strong>$${basePrice}</strong> USD ·
                    <span style="color:#c084fc">${changed.length} changing</span> ·
                    ${unchanged.length} unchanged
                </div>
            </div>
            <button class="btn-ghost" onclick="showInputStep()">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 12L6 8l4-4"/></svg>
                Back
            </button>
        </div>
        <div class="table-wrap" style="max-height:380px;margin-bottom:12px">
            <table class="data-table">
                <thead><tr>
                    <th>Territory</th><th>Cur</th><th>Current</th><th>New Price</th><th>Proceeds</th><th>~USD</th>
                </tr></thead>
                <tbody>
                    ${previewRows.map(r => {
                        const proceeds = r.newPrice * (1 - appleCut);
                        let usd;
                        if (r.currency === 'USD') usd = proceeds;
                        else if (rates[r.currency]) usd = proceeds / rates[r.currency];
                        else usd = null;
                        return `
                            <tr ${r.changed ? '' : 'style="opacity:0.4"'}>
                                <td>${r.flag} ${esc(r.name)}</td>
                                <td class="dim">${r.currency}</td>
                                <td class="mono dim">${fmtPrice(r.currentPrice, r.currency)}</td>
                                <td class="mono bold ${r.changed ? 'charm-highlight' : ''}">${fmtPrice(r.newPrice, r.currency)}</td>
                                <td class="mono dim">${fmtPrice(proceeds, r.currency)}</td>
                                <td class="mono dim">${usd != null ? '$'+usd.toFixed(2) : '—'}</td>
                            </tr>`;
                    }).join('')}
                </tbody>
            </table>
        </div>
        <div style="font-size:11px;color:#71717a;margin-bottom:12px">
            Effective: <strong>${savedStartDate}</strong> ·
            Preserve existing: <strong>${savedPreservePrice ? 'Yes' : 'No'}</strong>
        </div>
        <div class="actions-row">
            <button class="btn-ghost" onclick="closePriceModal()">Cancel</button>
            <button class="btn-primary" id="applyBtn" onclick="applyPrices()">
                Apply ${changed.length} Price Changes
            </button>
        </div>
    `;
}

// ──────────────────────────────────────────────────────────────
// STEP 4: Apply prices — per-territory price point lookup + POST
//
// For each territory:
//   1. GET price points for that territory
//   2. Find closest to our charm target price
//   3. POST the subscription price change
//
// Matches the confirmed working approach:
// https://gist.github.com/astashov/79dd4ef4e91ea012710145623bfe0984
// ──────────────────────────────────────────────────────────────

// Cache: territory → sorted price points array
const pricePointCache = {};

async function getPricePointsForTerritory(subId, territory) {
    const key = `${subId}-${territory}`;
    if (pricePointCache[key]) return pricePointCache[key];

    const data = await appleGetAll(
        `/v1/subscriptions/${subId}/pricePoints?filter[territory]=${territory}&limit=200`
    );
    const points = (data.data || []).map(pp => ({
        id: pp.id,
        price: parseFloat(pp.attributes.customerPrice),
    })).filter(pp => !isNaN(pp.price));

    points.sort((a, b) => a.price - b.price);
    pricePointCache[key] = points;
    return points;
}

function findClosestPricePoint(pricePoints, targetPrice) {
    if (!pricePoints.length) return null;
    let best = pricePoints[0];
    for (const pp of pricePoints) {
        if (Math.abs(pp.price - targetPrice) < Math.abs(best.price - targetPrice)) best = pp;
    }
    return best;
}

async function applyPrices() {
    const changed = previewRows.filter(r => r.changed);
    if (!changed.length) { showToast('Nothing to apply'); return; }

    const preservePrice = savedPreservePrice;

    // startDate: use today's date for immediate (confirmed working)
    const startDate = savedStartDate || new Date().toISOString().split('T')[0];

    console.log('─── APPLY START ───');
    console.log('  startDate:', startDate);
    console.log('  preservePrice:', preservePrice);
    console.log('  changed territories:', changed.length);

    const btn = document.getElementById('applyBtn');
    btn.disabled = true;

    let ok = 0, fail = 0;
    const succeeded = [], failed = [];

    try {
        for (let i = 0; i < changed.length; i++) {
            const row = changed[i];

            btn.innerHTML = `<div class="spinner spinner-sm"></div> ${i+1}/${changed.length} ${row.flag} ${row.tId}`;

            // 1. Get price points for this territory
            let pricePoints;
            try {
                pricePoints = await getPricePointsForTerritory(currentSubId, row.tId);
            } catch (e) {
                failed.push({ ...row, error: 'Failed to load price points: ' + e.message });
                fail++;
                continue;
            }

            // 2. Find closest price point to our charm target
            const best = findClosestPricePoint(pricePoints, row.newPrice);
            if (!best) {
                failed.push({ ...row, error: 'No price points available' });
                fail++;
                continue;
            }

            // 3. POST the price change
            const postBody = {
                data: {
                    type: 'subscriptionPrices',
                    attributes: {
                        preserveCurrentPrice: preservePrice,
                        startDate: startDate,
                    },
                    relationships: {
                        subscription: {
                            data: { type: 'subscriptions', id: currentSubId },
                        },
                        subscriptionPricePoint: {
                            data: { type: 'subscriptionPricePoints', id: best.id },
                        },
                        territory: {
                            data: { type: 'territories', id: row.tId },
                        },
                    },
                },
            };

            if (i === 0) {
                console.log('─── FIRST POST ───');
                console.log(JSON.stringify(postBody, null, 2));
            }

            const res = await applePost('/v1/subscriptionPrices', postBody);
            console.log(`  [${i+1}/${changed.length}] ${row.tId}: ${res.ok ? 'OK' : 'FAIL ' + res.error}`);

            if (res.ok) {
                ok++;
                succeeded.push(row);
            } else {
                fail++;
                failed.push({ ...row, error: res.error });
                if (fail >= 5 && ok === 0) {
                    console.error('  Bailing: first 5 all failed');
                    break;
                }
            }

            // Rate limit protection — 200ms between POSTs
            if (i < changed.length - 1) await new Promise(r => setTimeout(r, 200));
        }

        showResult(succeeded, failed, savedBasePrice, startDate);
    } catch (err) {
        console.error('applyPrices error:', err);
        btn.disabled = false;
        btn.innerHTML = `Apply ${changed.length} Price Changes`;
        showToast(err.message, 'error');
    }
}

// ──────────────────────────────────────────────────────────────
// STEP 5: Success / Results screen
// ──────────────────────────────────────────────────────────────
function showResult(succeeded, failed, basePrice, startDate) {
    document.getElementById('stepPreview').classList.add('hidden');
    const el = document.getElementById('stepResult');
    el.classList.remove('hidden');

    const subId = currentSubId;
    const allGood = failed.length === 0;
    const noneWorked = succeeded.length === 0;

    let html = '<div style="text-align:center;padding:20px 0 16px">';
    if (allGood) {
        html += `
            <div class="success-icon green" style="margin:0 auto 12px">&#10003;</div>
            <div style="font-size:18px;font-weight:600;margin-bottom:6px;color:#4ade80">Prices Updated</div>
            <div style="font-size:13px;color:#a1a1aa">
                ${succeeded.length} territories · Base <strong style="color:#fafafa">$${basePrice}</strong> · Effective ${startDate}
            </div>`;
    } else if (noneWorked) {
        html += `
            <div class="success-icon red" style="margin:0 auto 12px">&#10007;</div>
            <div style="font-size:18px;font-weight:600;margin-bottom:6px;color:#ef4444">Failed</div>
            <div style="font-size:13px;color:#a1a1aa">${failed.length} territories failed</div>`;
    } else {
        html += `
            <div class="success-icon yellow" style="margin:0 auto 12px">!</div>
            <div style="font-size:18px;font-weight:600;margin-bottom:6px;color:#facc15">Partial Success</div>
            <div style="font-size:13px;color:#a1a1aa">${succeeded.length} ok · ${failed.length} failed</div>`;
    }
    html += '</div>';

    if (succeeded.length > 0) {
        html += `<div class="table-wrap" style="max-height:250px;margin-bottom:12px">
            <table class="data-table"><thead><tr>
                <th>Territory</th><th>Cur</th><th>Old</th><th>New</th>
            </tr></thead><tbody>
                ${succeeded.map(r => `<tr>
                    <td>${r.flag} ${esc(r.name)}</td>
                    <td class="dim">${r.currency}</td>
                    <td class="mono dim">${fmtPrice(r.currentPrice, r.currency)}</td>
                    <td class="mono bold charm-highlight">${fmtPrice(r.newPrice, r.currency)}</td>
                </tr>`).join('')}
            </tbody></table></div>`;
    }

    if (failed.length > 0) {
        html += `<div class="error-box" style="margin-bottom:12px">
            <strong>${failed.length} failed:</strong><br>
            ${failed.slice(0,10).map(f => `${f.flag} ${f.tId}: ${esc(f.error)}`).join('<br>')}
            ${failed.length > 10 ? '<br>...and more' : ''}
        </div>`;
    }

    html += `<div class="actions-row">
        <button class="btn-primary" onclick="closePriceModal();setTimeout(()=>loadPrices('${subId}'),500)">Done</button>
    </div>`;

    el.innerHTML = html;
}

function closePriceModal() {
    document.getElementById('priceModal').classList.add('hidden');
}

// ─── Back Button ───
document.getElementById('backToApps').addEventListener('click', () => {
    document.getElementById('subsSection').classList.add('hidden');
    document.getElementById('appsSection').classList.remove('hidden');
    currentApp = null;
});

// ─── API Helpers ───
async function appleGet(path) {
    const res = await fetch(`/api/apple${path}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.errors?.[0]?.detail || data.error || `API ${res.status}`);
    return data;
}

async function appleGetAll(path) {
    let allData = [], allIncluded = [], url = path;
    while (url) {
        const res = await appleGet(url);
        if (res.data) allData = allData.concat(res.data);
        if (res.included) allIncluded = allIncluded.concat(res.included);
        if (res.links?.next) {
            try { url = new URL(res.links.next).pathname + new URL(res.links.next).search; }
            catch { url = res.links.next; }
        } else url = null;
    }
    return { data: allData, included: allIncluded };
}

async function applePost(path, body) {
    const res = await fetch(`/api/apple${path}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const text = await res.text();
    let data; try { data = JSON.parse(text); } catch { data = {}; }
    if (!res.ok) {
        const parts = (data.errors||[]).map(e => [e.title,e.detail,e.code].filter(Boolean).join(': '));
        return { ok: false, error: parts.join(' | ') || `API ${res.status}` };
    }
    return { ok: true, data };
}

// ─── Utilities ───
function esc(s) { if (!s) return ''; const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

function formatPeriod(p) {
    return { ONE_WEEK:'1 Week', ONE_MONTH:'1 Month', TWO_MONTHS:'2 Months',
             THREE_MONTHS:'3 Months', SIX_MONTHS:'6 Months', ONE_YEAR:'1 Year' }[p] || p || '';
}

function showSetupError(msg) { setupError.textContent = msg; setupError.classList.remove('hidden'); }
function hideSetupError() { setupError.classList.add('hidden'); }

function showToast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className = `toast ${type}`; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
}
