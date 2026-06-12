// --- VISUAL ARCHITECTURE THEME CONTROLLER ENGINE ---
function initThemeEngine() {
    const savedTheme = localStorage.getItem('shakthi_theme_variant') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleButtonUI(savedTheme);
}

function toggleThemeEngine() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const processingTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', processingTheme);
    localStorage.setItem('shakthi_theme_variant', processingTheme);
    updateThemeToggleButtonUI(processingTheme);
}

function updateThemeToggleButtonUI(theme) {
    const btn = document.getElementById('themeToggleBtn');
    if(!btn) return;
    btn.innerHTML = theme === 'dark' ? '🌙 Dark Mode Active' : '☀️ Light Mode Active';
}

initThemeEngine();

// --- CANVAS PARTICLES ANIMATION ENGINE ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];
const numberOfParticles = 65;

let mouseCoords = { x: null, y: null, radius: 140 };
window.addEventListener('mousemove', (e) => { mouseCoords.x = e.x; mouseCoords.y = e.y; });
window.addEventListener('mouseout', () => { mouseCoords.x = null; mouseCoords.y = null; });

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

        if (mouseCoords.x != null) {
            let dx = this.x - mouseCoords.x;
            let dy = this.y - mouseCoords.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouseCoords.radius) {
                let force = (mouseCoords.radius - distance) / mouseCoords.radius;
                this.x += (dx / distance) * force * 2;
                this.y += (dy / distance) * force * 2;
            }
        }
    }
    draw() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.25)' : 'rgba(79, 70, 229, 0.15)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        for (let j = i; j < particlesArray.length; j++) {
            let dx = particlesArray[i].x - particlesArray[j].x;
            let dy = particlesArray[i].y - particlesArray[j].y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 110) {
                const alphaValue = isDark ? (0.12 - (distance/110)*0.12) : (0.07 - (distance/110)*0.07);
                ctx.strokeStyle = `rgba(99, 102, 241, ${alphaValue})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

// System Components
const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const errorMessage = document.getElementById('errorMessage');

// Registry Seeds Storage Data Configuration
const defaultDataSeed = [{"no": "35634", "name": "NILMINI MAD", "page": "1"}, {"no": "35639", "name": "HGT Anuruddika", "page": "3"}, {"no": "35654", "name": "KPK SUBASINHE", "page": "5"}, {"no": "34319", "name": "K CHANDRASENA", "page": "149"}, {"no": "33263", "name": "BANDARAMANIKE RMN", "page": "10"}, {"no": "33307", "name": "SAMARANAYAKA MW", "page": "175"}, {"no": "33152", "name": "ALAHAKOON AMM", "page": "17"}, {"no": "33319", "name": "KUMARA SER", "page": "143"}, {"no": "35110", "name": "WILSON SMC", "page": "91"}, {"no": "34321", "name": "JAYASOORIYA RSL", "page": "183"}, {"no": "33196", "name": "KARAWITA KWDKW", "page": "171"}, {"no": "33177", "name": "PRIYANTHA HMP", "page": "173"}, {"no": "33280", "name": "PRIYADARSHANI LADM", "page": "127"}, {"no": "33325", "name": "BANDA MRN", "page": "S09-07"}, {"no": "34362", "name": "INDRANI KJ", "page": "137"}, {"no": "33171", "name": "RAJAPAKSHA RGD", "page": "145"}, {"no": "33330", "name": "LANSAKARA LMNP", "page": "139"}, {"no": "35733", "name": "GUNATHILAKA. RBSWM", "page": "48"}, {"no": "33246", "name": "PERUMBADAGE C", "page": "167"}, {"no": "33169", "name": "PUNYAWARDANA RMNDK", "page": "S09-11"}, {"no": "34363", "name": "WITHANA PWMS", "page": "155"}, {"no": "33270", "name": "KUMARA PTUA", "page": "187"}, {"no": "34311", "name": "HEMALATHA SAA", "page": "181"}, {"no": "34792", "name": "KUMARI MAIN", "page": "189"}, {"no": "35752", "name": "ANULAWATHI WH", "page": "153"}, {"no": "33272", "name": "DAHANAYAKA DASS", "page": "61"}, {"no": "33291", "name": "LEELAWATHI EA", "page": "63"}, {"no": "35774", "name": "HERATH HMRK", "page": "67"}, {"no": "33256", "name": "KUMARA SSS", "page": "135"}, {"no": "35609", "name": "RANATHUNGA SHCM", "page": "151"}, {"no": "35649", "name": "PANAWALA PVASP", "page": "71"}, {"no": "35784", "name": "WEERAKOON WMSN", "page": "73"}, {"no": "33323", "name": "ROHANA WP", "page": "169"}, {"no": "35789", "name": "SUBRAMANIYAM DA", "page": "77"}, {"no": "35459", "name": "SUGANDIKA MAM", "page": "79"}, {"no": "33237", "name": "SUMATHIPALA WDDP", "page": "81"}, {"no": "33232", "name": "KUMARA SCA", "page": "87"}, {"no": "33314", "name": "SUBHASINGHE SMHJ", "page": "185"}, {"no": "34790", "name": "THAKSHILA HMN", "page": "165"}, {"no": "35476", "name": "KUMARA WDSP", "page": "75"}, {"no": "35831", "name": "SEUWANDI VKAK", "page": "97"}, {"no": "35836", "name": "BANDARA HPGNP", "page": "99"}, {"no": "35842", "name": "KURUNERU ID", "page": "101"}, {"no": "35845", "name": "SAMARAKOON SMA", "page": "S09-15"}, {"no": "33233", "name": "SRIYANI CLR", "page": "S09-17"}, {"no": "33266", "name": "DILHANI MA", "page": "179"}, {"no": "33182", "name": "DAMAYANTHI DI", "page": "111"}, {"no": "33298", "name": "MALANI UGW", "page": "115"}, {"no": "33157", "name": "BANDA JM", "page": "117"}, {"no": "33318", "name": "CHAMARA SMT", "page": "119"}, {"no": "35476", "name": "KUMARA WDSP", "page": "121"}, {"no": "35857", "name": "KUMARA NBMR", "page": "123"}, {"no": "33159", "name": "ABERATHNA RPMK", "page": "125"}, {"no": "35846", "name": "SAMARAKOON SMA", "page": "129"}, {"no": "35871", "name": "DISSANAYAKA UGS", "page": "131"}, {"no": "33324", "name": "LAKMAL APC", "page": "133"}, {"no": "35997", "name": "KUMARI PHCR", "page": "177"}, {"no": "33204", "name": "RANASINGHE KN", "page": "163"}, {"no": "", "name": "W.M.S.Nisansala", "page": "83"}, {"no": "", "name": "R.M.N.Sisira Kumara", "page": "85"}, {"no": "35848", "name": "SENEVIRATHNA. AMG", "page": "113"}, {"no": "36007", "name": "KIRIWATHTHUDUWA KDSS", "page": "S09-03"}, {"no": "33153", "name": "NALANI MP", "page": "S09-05"}, {"no": "36034", "name": "MUDIYANSE RM", "page": "S09-09"}, {"no": "33169", "name": "PUNYAWARDHANA PMWDK", "page": "S09-11"}];

let dataset = JSON.parse(localStorage.getItem('shakthi_runtime_cache')) || defaultDataSeed;

function saveDatabaseStateLocally() {
    localStorage.setItem('shakthi_runtime_cache', JSON.stringify(dataset));
}

togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (usernameInput.value.trim() === "admin" && passwordInput.value.trim() === "shakthi123") {
        errorMessage.style.display = 'none';
        loginView.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        loginView.style.opacity = '0';
        loginView.style.transform = 'scale(0.95) translateY(-20px)';
        
        setTimeout(() => {
            loginView.style.display = 'none';
            mainView.classList.add('active-view');
            initAppPortalEngine();
        }, 450);
    } else {
        errorMessage.style.display = 'block';
        passwordInput.value = '';
        loginView.classList.add('shake-alert');
        setTimeout(() => loginView.classList.remove('shake-alert'), 400);
    }
});

function switchTab(tabId) {
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelectorAll('.sidebar-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    document.getElementById('nav-' + tabId).classList.add('active');
}

function initAppPortalEngine() {
    const tableBody = document.getElementById('tableBody');
    const deleteTableBody = document.getElementById('deleteTableBody');
    const searchInput = document.getElementById('searchInput');
    const noResults = document.getElementById('noResults');
    const dataEntryForm = document.getElementById('dataEntryForm');
    const successMessage = document.getElementById('successMessage');

    function updateMetrics() {
        animateCounterDigits('metric-total', dataset.length);
        animateCounterDigits('metric-pages', new Set(dataset.map(item => item.page)).size);
    }

    window.renderAll = function() {
        updateMetrics();
        const term = searchInput.value.toLowerCase().trim();
        const filtered = dataset.filter(i => 
            i.name.toLowerCase().includes(term) || 
            (i.no && i.no.toLowerCase().includes(term)) || 
            i.page.toLowerCase().includes(term)
        );

        tableBody.innerHTML = filtered.map((item, index) => `
            <tr class="cascading-row-item" style="animation-delay: ${Math.min(index * 15, 200)}ms">
                <td style="color: ${item.no ? 'var(--text-main)' : 'var(--text-muted)'}; font-weight:600;">${item.no || 'UNASSIGNED'}</td>
                <td><strong>${item.name}</strong></td>
                <td><span class="page-badge">${item.page}</span></td>
            </tr>
        `).join('');
        
        noResults.style.display = filtered.length ? 'none' : 'block';
        document.getElementById('dataTable').style.display = filtered.length ? 'table' : 'none';

        deleteTableBody.innerHTML = dataset.map((item, idx) => `
            <tr class="cascading-row-item" style="animation-delay: ${Math.min(idx * 12, 180)}ms">
                <td style="font-weight:600;">${item.no || '—'}</td>
                <td><strong>${item.name}</strong></td>
                <td><span class="page-badge">${item.page}</span></td>
                <td style="text-align: center;">
                    <button class="btn-delete" onclick="dispatchDeleteRow(${idx})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    searchInput.addEventListener('input', renderAll);

    dataEntryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        dataset.unshift({
            no: document.getElementById('newIdNo').value.trim(),
            name: document.getElementById('newName').value.trim(),
            page: document.getElementById('newPage').value.trim()
        });
        saveDatabaseStateLocally(); 
        dataEntryForm.reset();
        successMessage.style.display = 'block';
        setTimeout(() => { successMessage.style.display = 'none'; }, 3000);
        renderAll();
    });

    window.dispatchDeleteRow = function(targetIndex) {
        if (confirm(`Are you sure you want to permanently delete "${dataset[targetIndex].name}"?`)) {
            dataset.splice(targetIndex, 1);
            saveDatabaseStateLocally();
            renderAll();
        }
    };

    buildCounterGrids();
    renderSavedHistory();
    populateReportMonths();
    renderAll();
}

function animateCounterDigits(id, targetValue) {
    const element = document.getElementById(id);
    if (!element) return;
    let start = parseInt(element.textContent) || 0;
    if (start === targetValue) return;
    let duration = 600;
    let frameTime = null;

    function step(timestamp) {
        if (!frameTime) frameTime = timestamp;
        const progress = Math.min((timestamp - frameTime) / duration, 1);
        element.textContent = Math.floor((1 - Math.pow(1 - progress, 3)) * (targetValue - start) + start);
        if (progress < 1) window.requestAnimationFrame(step);
        else element.textContent = targetValue;
    }
    window.requestAnimationFrame(step);
}

// --- ENHANCED HIGH-ANIMATION CASH COUNTER INTERNALS ---
const MASTER_PASSWORD = "206206"; 
const banknoteDenoms = [5000, 2000, 1000, 500, 100, 50, 20];
const coinDenoms = [10, 5, 2, 1];
const allDenoms = [...banknoteDenoms, ...coinDenoms];

let currentGrandTotal = 0;
let currentItemCount = 0;

function buildCounterGrids() {
    const notesGrid = document.getElementById('notesGrid');
    const coinsGrid = document.getElementById('coinsGrid');
    notesGrid.innerHTML = ''; coinsGrid.innerHTML = '';

    buildGridStructure(banknoteDenoms, notesGrid);
    buildGridStructure(coinDenoms, coinsGrid);
}

function buildGridStructure(elementsArray, targetContainer) {
    elementsArray.forEach(value => {
        const card = document.createElement('div');
        card.className = `denom-row`;
        card.id = `row-wrapper-${value}`;
        card.innerHTML = `
            <div class="label-group">
                <span class="denom-badge bg-${value}">Rs. ${value}</span>
                <span class="multiply-sign">×</span>
                <div class="counter-input-container">
                    <input type="number" 
                           class="counter-input" 
                           id="input-${value}"
                           placeholder="0" 
                           min="0"
                           step="1"
                           data-denom="${value}" 
                           onkeydown="blockNonNumericKeys(event)"
                           oninput="processCalculations(${value})">
                </div>
            </div>
            <div class="row-total" id="total-${value}">0.00</div>
        `;
        targetContainer.appendChild(card);
    });
}

function blockNonNumericKeys(event) {
    if (['e', 'E', '+', '-', '.'].includes(event.key)) event.preventDefault();
}

function processCalculations(activeDenom = null) {
    let cumulativeTotal = 0;
    let cumulativeItems = 0;

    allDenoms.forEach(denomination => {
        const inputField = document.getElementById(`input-${denomination}`);
        const rowWrapper = document.getElementById(`row-wrapper-${denomination}`);
        let count = parseInt(inputField.value, 10) || 0;

        if (count < 0) { count = 0; inputField.value = ''; }

        if (count > 0) {
            rowWrapper.classList.add('active-counting');
        } else {
            rowWrapper.classList.remove('active-counting');
        }

        const rowVal = denomination * count;
        cumulativeTotal += rowVal;
        cumulativeItems += count;

        if (activeDenom === denomination) {
            animateRowTotalValue(`total-${denomination}`, rowVal);
        } else if (!activeDenom) {
            document.getElementById(`total-${denomination}`).innerText = rowVal.toLocaleString('en-US', { minimumFractionDigits: 2 });
        }
    });

    currentItemCount = cumulativeItems;
    currentGrandTotal = cumulativeTotal;

    animateGrandDisplayTotal(cumulativeTotal);
    document.getElementById('countSummary').innerText = `Total Items Counted: ${cumulativeItems} units`;
    document.getElementById('totalInWords').innerText = convertToLankanWords(cumulativeTotal).replace(/\s+/g, ' ').trim() + " Only";

    const maxCapacityThreshold = 500000; 
    const filledPercentage = Math.min((cumulativeTotal / maxCapacityThreshold) * 100, 100);
    document.getElementById('loadVolumeGlowBar').style.width = `${filledPercentage}%`;
}

function animateRowTotalValue(elementId, targetVal) {
    const targetElement = document.getElementById(elementId);
    targetElement.innerText = targetVal.toLocaleString('en-US', { minimumFractionDigits: 2 });
    targetElement.style.transform = "scale(1.25)";
    setTimeout(() => { targetElement.style.transform = "scale(1)"; }, 150);
}

function animateGrandDisplayTotal(targetVal) {
    const grandDisplay = document.getElementById('grandTotal');
    let currentVal = parseFloat(grandDisplay.innerText.replace(/[^\d.]/g, '')) || 0;
    if (currentVal === targetVal) return;

    grandDisplay.style.transform = "scale(0.95) rotateX(15deg)";
    
    let startTimestamp = null;
    const animationTimeDuration = 450;

    function loopOdometer(timestamp) {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / animationTimeDuration, 1);
        const easeValue = 1 - Math.pow(1 - progress, 4);
        
        const currentComputedIteration = currentVal + (targetVal - currentVal) * easeValue;
        grandDisplay.innerText = `Rs. ${currentComputedIteration.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        if (progress < 1) {
            window.requestAnimationFrame(loopOdometer);
        } else {
            grandDisplay.innerText = `Rs. ${targetVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            grandDisplay.style.transform = "scale(1) rotateX(0deg)";
        }
    }
    window.requestAnimationFrame(loopOdometer);
}

function saveCounterRecord() {
    if (currentItemCount === 0 && currentGrandTotal === 0) {
        alert("Cannot commit an empty calculation matrix layer!");
        return;
    }

    const now = new Date();
    const fullTimestamp = `${now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' })} at ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}`;

    const breakdown = {};
    allDenoms.forEach(denom => {
        const val = parseInt(document.getElementById(`input-${denom}`).value, 10) || 0;
        if (val > 0) breakdown[denom] = val;
    });

    let ledgerHistory = JSON.parse(localStorage.getItem('lkr_ledger_history')) || [];
    ledgerHistory.unshift({ id: Date.now(), timestamp: fullTimestamp, itemCount: currentItemCount, grandTotal: currentGrandTotal, breakdown: breakdown });
    localStorage.setItem('lkr_ledger_history', JSON.stringify(ledgerHistory));
    
    renderSavedHistory();
    populateReportMonths();
    
    const displayPanel = document.getElementById('totalDisplayPanel');
    displayPanel.style.boxShadow = "0 0 40px rgba(16, 185, 129, 0.6)";
    setTimeout(() => { displayPanel.style.boxShadow = "var(--shadow-md), var(--shadow-glow)"; }, 600);
}

function renderSavedHistory() {
    const historyBody = document.getElementById('historyBody');
    if (!historyBody) return;
    const ledgerHistory = JSON.parse(localStorage.getItem('lkr_ledger_history')) || [];
    historyBody.innerHTML = '';

    if (ledgerHistory.length === 0) {
        historyBody.innerHTML = `<tr><td colspan="4" style="text-align:center; font-style:italic; padding:30px; color:var(--text-muted);">No logs documented in active runtime layout memory.</td></tr>`;
        return;
    }

    ledgerHistory.forEach(item => {
        const mainRow = document.createElement('tr');
        mainRow.className = "clickable-row";
        mainRow.setAttribute('onclick', `toggleDetailsDrawer(${item.id})`);
        mainRow.innerHTML = `
            <td style="font-weight: 600; color: var(--primary);">▼ ${item.timestamp}</td>
            <td>${item.itemCount} units</td>
            <td style="font-weight: 700; color: var(--success);">Rs. ${item.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
            <td style="text-align: center;" onclick="event.stopPropagation();">
                <button class="btn-delete-single" onclick="secureDeleteSingleRecord(${item.id})">🗑️</button>
            </td>
        `;

        const detailsRow = document.createElement('tr');
        detailsRow.id = `details-${item.id}`;
        detailsRow.className = "details-row";
        
        let chipsHtml = '';
        allDenoms.forEach(denom => {
            const qty = item.breakdown && item.breakdown[denom] ? item.breakdown[denom] : 0;
            if (qty > 0) {
                chipsHtml += `
                    <div class="breakdown-chip">
                        <span class="chip-label">Rs. ${denom}</span> 
                        <span>×</span> 
                        <span class="chip-count">${qty}</span> 
                        <span>=</span> 
                        <span class="chip-total">Rs. ${(denom * qty).toLocaleString()}</span>
                    </div>
                `;
            }
        });

        detailsRow.innerHTML = `
            <td colspan="4">
                <div class="details-container">
                    <div class="details-heading">Detailed Valuation Allocation Matrix:</div>
                    <div class="breakdown-chips-grid">${chipsHtml || 'No structural metrics found.'}</div>
                </div>
            </td>
        `;

        historyBody.appendChild(mainRow);
        historyBody.appendChild(detailsRow);
    });
}

function toggleDetailsDrawer(recordId) {
    const drawer = document.getElementById(`details-${recordId}`);
    drawer.style.display = drawer.style.display === "table-row" ? "none" : "table-row";
}

function secureDeleteSingleRecord(recordId) {
    if (prompt("SECURITY RE-VERIFICATION:\nEnter Admin Token [206206] to drop this transaction record:") === MASTER_PASSWORD) {
        let ledgerHistory = JSON.parse(localStorage.getItem('lkr_ledger_history')) || [];
        localStorage.setItem('lkr_ledger_history', JSON.stringify(ledgerHistory.filter(item => item.id !== recordId)));
        renderSavedHistory();
        populateReportMonths();
    } else {
        alert("Security matrix key mismatch!");
    }
}

function secureClearPermanentHistory() {
    if (prompt("CRITICAL OPERATIONS PHALANX:\nEnter Master Database Password [206206] to drop historical structural matrix:") === MASTER_PASSWORD) {
        localStorage.removeItem('lkr_ledger_history');
        renderSavedHistory();
        populateReportMonths();
    } else {
        alert("Operation unauthorized!");
    }
}

function clearAllCounterInputs() {
    document.querySelectorAll('.counter-input').forEach(input => input.value = '');
    processCalculations();
}

function convertToLankanWords(num) {
    if (num === 0) return "Zero Rupees";
    const units = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    function resolveBelowThousand(n) {
        let chunkText = "";
        if (n >= 100) { chunkText += units[Math.floor(n / 100)] + 'Hundred '; n %= 100; if (n > 0) chunkText += 'and '; }
        if (n < 20) chunkText += units[n];
        else chunkText += tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + units[n % 10] : '') + ' ';
        return chunkText;
    }

    let outString = '';
    let crores = Math.floor(num / 10000000); num %= 10000000;
    let lakhs = Math.floor(num / 100000); num %= 100000;
    let thousands = Math.floor(num / 1000); num %= 1000;

    if (crores > 0) outString += resolveBelowThousand(crores).trim() + ' Crore ';
    if (lakhs > 0) outString += resolveBelowThousand(lakhs).trim() + ' Lakh ';
    if (thousands > 0) outString += resolveBelowThousand(thousands).trim() + ' Thousand ';
    if (num > 0) outString += resolveBelowThousand(num);

    return outString.trim() + ' Rupees';
}

function populateReportMonths() {
    const monthSelect = document.getElementById('reportMonthSelect');
    if (!monthSelect) return;
    
    const ledgerHistory = JSON.parse(localStorage.getItem('lkr_ledger_history')) || [];
    const uniqueMonths = new Set();
    
    ledgerHistory.forEach(item => {
        const parts = item.timestamp.split(' ');
        if (parts.length >= 3) {
            const month = parts[0];
            const year = parts[2];
            uniqueMonths.add(`${month} ${year}`);
        }
    });

    monthSelect.innerHTML = '';
    if (uniqueMonths.size === 0) {
        const current = new Date();
        const fallbackKey = `${current.toLocaleDateString('en-US', { month: 'short' })} ${current.getFullYear()}`;
        uniqueMonths.add(fallbackKey);
    }

    Array.from(uniqueMonths).forEach(monthKey => {
        const opt = document.createElement('option');
        opt.value = monthKey;
        opt.innerText = monthKey;
        monthSelect.appendChild(opt);
    });
}

function downloadMonthlyPDFReport() {
    const monthSelect = document.getElementById('reportMonthSelect');
    if (!monthSelect || !monthSelect.value) {
        alert("No data available to build a structured audit layer statement.");
        return;
    }
    
    const targetMonthYear = monthSelect.value; 
    const ledgerHistory = JSON.parse(localStorage.getItem('lkr_ledger_history')) || [];
    
    const monthlyRecords = ledgerHistory.filter(item => {
        const parts = item.timestamp.split(' ');
        if (parts.length >= 3) {
            return `${parts[0]} ${parts[2]}` === targetMonthYear;
        }
        return false;
    });

    if (monthlyRecords.length === 0) {
        alert(`No historical records found matching the timeline parameters of ${targetMonthYear}`);
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

    let aggregateValuation = 0;
    let aggregateItemsCount = 0;
    const totalDenominationBreakdown = {};
    allDenoms.forEach(d => totalDenominationBreakdown[d] = 0);

    monthlyRecords.forEach(rec => {
        aggregateValuation += rec.grandTotal;
        aggregateItemsCount += rec.itemCount;
        if (rec.breakdown) {
            Object.keys(rec.breakdown).forEach(denom => {
                totalDenominationBreakdown[denom] += (rec.breakdown[denom] || 0);
            });
        }
    });

    doc.setFillColor(15, 23, 42); 
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("SHAKTHI PORTAL AUDIT REGISTRY", 15, 18);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text(`Monthly Balance Sheet Financial Engine Output Statement`, 15, 25);
    doc.text(`Target Processing Parameter Profile: ${targetMonthYear.toUpperCase()}`, 15, 30);

    doc.setFillColor(248, 250, 252);
    doc.roundedRect(15, 48, 180, 25, 3, 3, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(15, 48, 180, 25, 3, 3, 'S');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    doc.text("GRAND MONTHLY REVENUE ACCUMULATION", 22, 56);
    doc.setFontSize(20);
    doc.setTextColor(16, 185, 129); 
    doc.text(`Rs. ${aggregateValuation.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 22, 66);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text("AGGREGATE UNITS", 135, 56);
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text(`${aggregateItemsCount.toLocaleString()} Units`, 135, 66);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(`Amount in words: ${convertToLankanWords(aggregateValuation)} Only.`, 15, 80);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text("1. Consolidated Denomination Volume Matrix", 15, 90);

    const breakdownTableBody = [];
    allDenoms.forEach(denom => {
        const unitQty = totalDenominationBreakdown[denom] || 0;
        const subSum = denom * unitQty;
        breakdownTableBody.push([
            `Rs. ${denom.toLocaleString()}`,
            `${unitQty.toLocaleString()} Units`,
            `Rs. ${subSum.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
        ]);
    });

    doc.autoTable({
        startY: 94,
        margin: { left: 15, right: 15 },
        head: [['Denomination Type', 'Accumulated Item Units Count', 'Total Structural Valuation Mapping']],
        body: breakdownTableBody,
        theme: 'striped',
        headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold' },
        columnStyles: {
            0: { fontStyle: 'bold' },
            1: { halign: 'center' },
            2: { halign: 'right', fontStyle: 'bold' }
        }
    });

    let currentYPosition = doc.lastAutoTable.finalY + 12;
    if (currentYPosition > 230) {
        doc.addPage();
        currentYPosition = 20;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text("2. Chronological Ledger Operations History Streams", 15, currentYPosition);

    const timelineTableBody = [];
    [...monthlyRecords].reverse().forEach(rec => {
        timelineTableBody.push([
            rec.timestamp,
            `${rec.itemCount} Units`,
            `Rs. ${rec.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
        ]);
    });

    doc.autoTable({
        startY: currentYPosition + 4,
        margin: { left: 15, right: 15 },
        head: [['Date & Execution Timestamp', 'Items Processed Volume', 'Valuation Matrix Magnitude Balance']],
        body: timelineTableBody,
        theme: 'grid',
        headStyles: { fillColor: [79, 70, 229], textColor: [255, 255, 255], fontStyle: 'bold' },
        columnStyles: {
            0: { fontStyle: 'normal' },
            1: { halign: 'center' },
            2: { halign: 'right', fontStyle: 'bold' }
        }
    });

    let finalY = doc.lastAutoTable.finalY + 20;
    if (finalY > 260) {
        doc.addPage();
        finalY = 30;
    }
    doc.setDrawColor(203, 213, 225);
    doc.line(15, finalY, 195, finalY);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Automated Secure Generation Core Engine - Shakthi Ithiri Systems Matrix Pro v4.0", 15, finalY + 6);
    doc.text("System Management Authorization Signature Required: ________________________", 110, finalY + 6);

    const sanitizedFilename = targetMonthYear.toLowerCase().replace(' ', '_');
    doc.save(`shakthi_monthly_report_${sanitizedFilename}.pdf`);
}

function exportPermanentDatabaseHTML() {
    let compiledOutputSource = document.documentElement.outerHTML.replace(JSON.stringify(defaultDataSeed), JSON.stringify(dataset));
    compiledOutputSource = compiledOutputSource.replace('id="loginView"', 'id="loginView" style="display: none;"');
    compiledOutputSource = compiledOutputSource.replace('id="mainView"', 'id="mainView" class="dashboard-wrapper active-view" style="display: block; opacity: 1;"');
    
    const persistentBlob = new Blob(["<!DOCTYPE html>\n" + compiledOutputSource], { type: "text/html" });
    const temporaryAnchorElement = document.createElement("a");
    temporaryAnchorElement.href = URL.createObjectURL(persistentBlob);
    temporaryAnchorElement.download = "shakthi_upgraded.html";
    temporaryAnchorElement.click();
}