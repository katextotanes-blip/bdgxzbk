// --- STATE ARRAYS ---
let supports = [
    { id: 1, type: 'pin', x: 0 }, 
    { id: 2, type: 'roller', x: 20 }
];
let loads = [];

// --- AISC W-SHAPE DATABASE ---
const shapesDB = [
    { name: "W44X335", weight: 335, zx: 1620.0, sx: 1410.0, ix: 31100, bf_2tf: 4.5, h_tw: 38.0 },
    { name: "W44X290", weight: 290, zx: 1410.0, sx: 1240.0, ix: 27000, bf_2tf: 5.02, h_tw: 45.0 },
    { name: "W40X397", weight: 397, zx: 1800.0, sx: 1560.0, ix: 36000, bf_2tf: 3.66, h_tw: 28.0 },
    { name: "W40X324", weight: 324, zx: 1460.0, sx: 1280.0, ix: 29600, bf_2tf: 4.4, h_tw: 34.2 },
    { name: "W40X211", weight: 211, zx: 906.0, sx: 786.0, ix: 18600, bf_2tf: 4.17, h_tw: 45.6 },
    { name: "W36X302", weight: 302, zx: 1280.0, sx: 1130.0, ix: 24100, bf_2tf: 4.96, h_tw: 33.9 },
    { name: "W36X232", weight: 232, zx: 936.0, sx: 809.0, ix: 18000, bf_2tf: 3.86, h_tw: 37.3 },
    { name: "W36X150", weight: 150, zx: 581.0, sx: 504.0, ix: 9040, bf_2tf: 6.37, h_tw: 51.9 },
    { name: "W33X201", weight: 201, zx: 773.0, sx: 686.0, ix: 11600, bf_2tf: 6.85, h_tw: 41.7 },
    { name: "W33X118", weight: 118, zx: 415.0, sx: 359.0, ix: 5900, bf_2tf: 7.76, h_tw: 54.5 },
    { name: "W30X173", weight: 173, zx: 607.0, sx: 541.0, ix: 8230, bf_2tf: 7.04, h_tw: 40.8 },
    { name: "W30X99", weight: 99, zx: 312.0, sx: 269.0, ix: 3990, bf_2tf: 7.8, h_tw: 51.9 },
    { name: "W27X146", weight: 146, zx: 464.0, sx: 414.0, ix: 5620, bf_2tf: 7.16, h_tw: 39.4 },
    { name: "W27X84", weight: 84, zx: 244.0, sx: 213.0, ix: 2850, bf_2tf: 7.78, h_tw: 52.7 },
    { name: "W24X104", weight: 104, zx: 289.0, sx: 258.0, ix: 3100, bf_2tf: 8.5, h_tw: 43.1 },
    { name: "W24X55", weight: 55, zx: 134.0, sx: 114.0, ix: 1350, bf_2tf: 6.94, h_tw: 54.6 },
    { name: "W21X101", weight: 101, zx: 253.0, sx: 227.0, ix: 2420, bf_2tf: 7.68, h_tw: 37.5 },
    { name: "W21X44", weight: 44, zx: 95.4, sx: 81.6, ix: 843, bf_2tf: 7.22, h_tw: 53.6 },
    { name: "W18X130", weight: 130, zx: 290.0, sx: 256.0, ix: 3480, bf_2tf: 4.65, h_tw: 23.9 },
    { name: "W18X86", weight: 86, zx: 186.0, sx: 166.0, ix: 1530, bf_2tf: 7.2, h_tw: 33.4 },
    { name: "W18X50", weight: 50, zx: 101.0, sx: 88.9, ix: 800, bf_2tf: 6.57, h_tw: 45.2 },
    { name: "W18X35", weight: 35, zx: 66.5, sx: 57.6, ix: 510, bf_2tf: 7.06, h_tw: 53.5 },
    { name: "W16X100", weight: 100, zx: 198.0, sx: 175.0, ix: 1490, bf_2tf: 5.29, h_tw: 24.3 },
    { name: "W16X40", weight: 40, zx: 73.0, sx: 64.7, ix: 518, bf_2tf: 6.93, h_tw: 46.5 },
    { name: "W16X26", weight: 26, zx: 44.2, sx: 38.4, ix: 301, bf_2tf: 7.97, h_tw: 56.8 },
    { name: "W14X132", weight: 132, zx: 234.0, sx: 209.0, ix: 1530, bf_2tf: 7.15, h_tw: 17.7 },
    { name: "W14X90", weight: 90, zx: 157.0, sx: 143.0, ix: 999, bf_2tf: 10.2, h_tw: 25.9 },
    { name: "W14X61", weight: 61, zx: 102.0, sx: 92.1, ix: 640, bf_2tf: 7.75, h_tw: 30.4 },
    { name: "W14X43", weight: 43, zx: 69.6, sx: 62.6, ix: 428, bf_2tf: 7.54, h_tw: 37.4 },
    { name: "W14X22", weight: 22, zx: 33.2, sx: 29.0, ix: 199, bf_2tf: 7.46, h_tw: 53.3 },
    { name: "W12X96", weight: 96, zx: 147.0, sx: 131.0, ix: 833, bf_2tf: 6.76, h_tw: 17.7 },
    { name: "W12X53", weight: 53, zx: 77.9, sx: 70.6, ix: 425, bf_2tf: 8.69, h_tw: 28.1 },
    { name: "W12X26", weight: 26, zx: 37.2, sx: 33.4, ix: 204, bf_2tf: 8.54, h_tw: 47.2 },
    { name: "W10X112", weight: 112, zx: 147.0, sx: 126.0, ix: 716, bf_2tf: 4.17, h_tw: 10.4 },
    { name: "W10X54", weight: 54, zx: 66.6, sx: 60.0, ix: 303, bf_2tf: 8.15, h_tw: 21.2 },
    { name: "W10X33", weight: 33, zx: 38.8, sx: 35.0, ix: 171, bf_2tf: 9.15, h_tw: 27.1 },
    { name: "W8X67", weight: 67, zx: 70.1, sx: 60.4, ix: 272, bf_2tf: 4.43, h_tw: 11.1 },
    { name: "W8X35", weight: 35, zx: 34.7, sx: 31.2, ix: 127, bf_2tf: 8.1, h_tw: 20.5 },
    { name: "W8X15", weight: 15, zx: 13.6, sx: 11.8, ix: 48, bf_2tf: 6.37, h_tw: 28.1 }
];

// --- STEEL GRADE DATABASE ---
const steelGradesData = [
    {name: "A36", fy: 36}, {name: "A53 Gr. B", fy: 35}, {name: "A500 Gr. B", fy: 42},
    {name: "A500 Gr. C", fy: 46}, {name: "A501 Gr. A", fy: 36}, {name: "A501 Gr. B", fy: 50},
    {name: "A529 Gr. 50", fy: 50}, {name: "A529 Gr. 55", fy: 55}, {name: "A709 36", fy: 36},
    {name: "A1043 36", fy: 36}, {name: "A1043 50", fy: 50}, {name: "A1085 Gr. A", fy: 50},
    {name: "A572 Gr. 42", fy: 42}, {name: "A572 Gr. 50", fy: 50}, {name: "A572 Gr. 55", fy: 55},
    {name: "A572 Gr. 60", fy: 60}, {name: "A572 Gr. 65", fy: 65}, {name: "A618 Gr. Ia, Ib, & II", fy: 50},
    {name: "A618 Gr. III", fy: 50}, {name: "A709 50", fy: 50}, {name: "A709 50S", fy: 50},
    {name: "A709 50W", fy: 50}, {name: "A913 50", fy: 50}, {name: "A913 60", fy: 60},
    {name: "A913 65", fy: 65}, {name: "A913 70", fy: 70}, {name: "A992", fy: 50},
    {name: "A1065 Gr. 50", fy: 50}, {name: "A588", fy: 50}, {name: "A847", fy: 50},
    {name: "A1065 Gr. 50W", fy: 50}
];

// --- EVENT LISTENERS ---
document.getElementById('load-type').addEventListener('change', function(e) {
    const val = e.target.value;
    document.getElementById('load-end-row').style.display = (val === 'udl' || val === 'triangular') ? 'flex' : 'none';

    // UI Logic to hide original DL/LL and inject Triangular "Peak" inputs cleanly
    const dlInput = document.getElementById('load-dl');
    const llInput = document.getElementById('load-ll');
    let triExtra = document.getElementById('triangular-params');

    if (dlInput && llInput) {
        dlInput.parentElement.style.display = val === 'triangular' ? 'none' : 'block';
        llInput.parentElement.style.display = val === 'triangular' ? 'none' : 'block';
    }

    if (val === 'triangular') {
        if (!triExtra) {
            const div = document.createElement('div');
            div.id = 'triangular-params';
            div.style = "display: flex; gap: 10px; margin-top: 10px; width: 100%; flex-wrap: wrap;";
            div.innerHTML = `
                <div style="width: 100%; margin-bottom: 5px;"><small style="color:#00fcfc;">* Triangular loads inherently start at 0 k/ft.</small></div>
                <div style="flex:1"><label style="font-size: 0.8rem; color: #94a3b8;">Peak DL (k/ft)</label><input type="number" id="load-dl-end" value="0" step="0.1" style="width:100%; padding:8px; border-radius:4px; border:1px solid #334155; background: transparent; color: white;"></div>
                <div style="flex:1"><label style="font-size: 0.8rem; color: #94a3b8;">Peak LL (k/ft)</label><input type="number" id="load-ll-end" value="0" step="0.1" style="width:100%; padding:8px; border-radius:4px; border:1px solid #334155; background: transparent; color: white;"></div>
            `;
            document.getElementById('load-end-row').insertAdjacentElement('afterend', div);
        }
        document.getElementById('triangular-params').style.display = 'flex';
    } else {
        if (triExtra) triExtra.style.display = 'none';
    }
});

document.getElementById('span-length').addEventListener('input', updateUI);

document.getElementById('btn-add-sup').addEventListener('click', function() {
    const type = document.getElementById('sup-type').value;
    const x = parseFloat(document.getElementById('sup-x').value);
    const maxL = parseFloat(document.getElementById('span-length').value);
    
    if (isNaN(x) || x < 0 || x > maxL) {
        alert("Support location must be between 0 and the Total Span Length.");
        return;
    }
    supports.push({ id: Date.now(), type: type, x: x });
    updateUI();
});

document.getElementById('btn-add-load').addEventListener('click', function() {
    const type = document.getElementById('load-type').value;
    const x1 = parseFloat(document.getElementById('load-x1').value);
    const x2 = (type === 'udl' || type === 'triangular') ? parseFloat(document.getElementById('load-x2').value) : x1;
    
    let dl = 0, ll = 0, dl2 = 0, ll2 = 0;

    // Isolate Triangular logic (Start is 0, End is User Input)
    if (type === 'triangular') {
        dl = 0; 
        ll = 0; 
        dl2 = parseFloat(document.getElementById('load-dl-end')?.value) || 0;
        ll2 = parseFloat(document.getElementById('load-ll-end')?.value) || 0;
    } else {
        dl = parseFloat(document.getElementById('load-dl').value) || 0;
        ll = parseFloat(document.getElementById('load-ll').value) || 0;
        dl2 = dl;
        ll2 = ll;
    }

    const maxL = parseFloat(document.getElementById('span-length').value);
    
    if (isNaN(x1) || x1 < 0 || x1 > maxL || ((type === 'udl' || type === 'triangular') && (x2 < x1 || x2 > maxL))) {
        alert("Invalid load locations. Ensure they fit within the span.");
        return;
    }
    loads.push({ id: Date.now(), type: type, x1: x1, x2: x2, dl: dl, ll: ll, dl2: dl2, ll2: ll2 });
    updateUI();
});

document.getElementById('btn-execute').addEventListener('click', executeDesign);

window.removeSupport = function(id) { supports = supports.filter(s => s.id !== id); updateUI(); };
window.removeLoad = function(id) { loads = loads.filter(l => l.id !== id); updateUI(); };

// --- UI UPDATER & CANVAS ---
function updateUI() {
    document.getElementById('support-list').innerHTML = supports.map(s => 
        `<div class="list-item"><span><b>${s.type.toUpperCase()}</b> at x = ${s.x} ft</span> <button class="del-btn" onclick="window.removeSupport(${s.id})">✕</button></div>`
    ).join('');

    document.getElementById('load-list').innerHTML = loads.map(l => {
        let locText = l.type === 'point' ? `x = ${l.x1}ft` : `x = ${l.x1}ft to ${l.x2}ft`;
        let unit = l.type === 'point' ? 'k' : 'k/ft';
        
        let vals = l.type === 'triangular' 
            ? `Peak DL:${l.dl2}, Peak LL:${l.ll2} ${unit}`
            : `DL:${l.dl}${unit} LL:${l.ll}${unit}`;

        return `<div class="list-item"><span><b>${l.type.toUpperCase()}</b><br>${locText} | ${vals}</span> <button class="del-btn" onclick="window.removeLoad(${l.id})">✕</button></div>`;
    }).join('');

    drawCanvas();
}

function drawCanvas() {
    const container = document.getElementById('canvas-container');
    const canvas = document.getElementById('beamCanvas');
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const L = parseFloat(document.getElementById('span-length').value) || 20;
    const pad = 40;
    const drawableWidth = canvas.width - (pad * 2);
    const scale = drawableWidth / L;
    const yBase = canvas.height * 0.7;

    // Draw Beam
    ctx.beginPath(); ctx.moveTo(pad, yBase); ctx.lineTo(pad + drawableWidth, yBase);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 6; ctx.stroke();

    // Draw Supports
    ctx.fillStyle = '#60a5fa';
    supports.forEach(s => {
        const px = pad + (s.x * scale);
        ctx.beginPath();
        if (s.type === 'pin') { ctx.moveTo(px, yBase); ctx.lineTo(px - 10, yBase + 16); ctx.lineTo(px + 10, yBase + 16); ctx.fill(); } 
        else if (s.type === 'roller') { ctx.arc(px, yBase + 8, 8, 0, Math.PI * 2); ctx.fill(); } 
        else if (s.type === 'fixed') { 
            let offset = s.x === 0 ? -10 : 0; 
            ctx.fillRect(px + offset, yBase - 20, 10, 40); 
        }
    });

    // Draw Loads
    ctx.strokeStyle = '#ef4444'; ctx.fillStyle = '#ef4444'; ctx.lineWidth = 2;
    loads.forEach(l => {
        const px1 = pad + (l.x1 * scale);
        const yStart = yBase - 70; const yEnd = yBase - 10;
        
        if (l.type === 'point') { 
            drawArrow(ctx, px1, yStart, yEnd); 
        } 
        else if (l.type === 'udl') {
            const px2 = pad + (l.x2 * scale);
            ctx.beginPath(); ctx.moveTo(px1, yStart); ctx.lineTo(px2, yStart); ctx.stroke();
            let widthSpan = px2 - px1;
            if (widthSpan > 0) {
                let numArrows = Math.max(2, Math.floor(widthSpan / 25)); 
                for (let i = 0; i <= numArrows; i++) drawArrow(ctx, px1 + (widthSpan * (i / numArrows)), yStart, yEnd);
            }
        }
        else if (l.type === 'triangular') {
            const px2 = pad + (l.x2 * scale);
            const p1Total = l.dl + l.ll; // 0
            const p2Total = l.dl2 + l.ll2;
            const maxP = Math.max(p1Total, p2Total, 0.0001);
            
            const h1 = (p1Total / maxP) * 60; // 0
            const h2 = (p2Total / maxP) * 60; // 60
            
            const graphY1 = yBase - h1 - 10;
            const graphY2 = yBase - h2 - 10;

            ctx.beginPath(); 
            ctx.moveTo(px1, yBase); 
            ctx.lineTo(px1, graphY1); 
            ctx.lineTo(px2, graphY2); 
            ctx.lineTo(px2, yBase); 
            ctx.closePath();
            
            ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
            ctx.fill();
            ctx.stroke();
            
            let widthSpan = px2 - px1;
            if (widthSpan > 0) {
                ctx.fillStyle = '#ef4444'; // reset for arrows
                let numArrows = Math.max(3, Math.floor(widthSpan / 20)); 
                for (let i = 0; i <= numArrows; i++) {
                    let frac = i / numArrows;
                    let arrX = px1 + (widthSpan * frac);
                    let arrYTop = yBase - (h1 + (h2 - h1) * frac) - 10; 
                    if (arrYTop < yBase - 15) drawArrow(ctx, arrX, arrYTop, yBase - 5); 
                }
            }
        }
    });
}

function drawArrow(ctx, x, yStart, yEnd) {
    ctx.beginPath(); ctx.moveTo(x, yStart); ctx.lineTo(x, yEnd); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 5, yEnd - 8); ctx.lineTo(x + 5, yEnd - 8); ctx.lineTo(x, yEnd); ctx.closePath(); ctx.fill();
}

// --- DEFLECTION HELPERS ---
function calculateDeflection(testLoads, L_in, E, I_x, isCantilever, deflMode) {
    let totalDelta = 0;
    testLoads.forEach(l => {
        // Core Logic: Isolates Live Load for L/360, uses Total for L/240
        let p1 = deflMode === 'l360' ? (l.ll || 0) : ((l.dl || 0) + (l.ll || 0));
        let p2 = l.type === 'triangular' ? (deflMode === 'l360' ? (l.ll2 || 0) : ((l.dl2 || 0) + (l.ll2 || 0))) : p1;
        
        let p_min = Math.min(p1, p2);
        let p_tri = Math.max(p1, p2) - p_min;

        if (isCantilever) {
            if (l.type === 'point') totalDelta += (p1 * Math.pow(L_in, 3)) / (3 * E * I_x);
            else if (l.type === 'udl') totalDelta += ((p1/12) * Math.pow(L_in, 4)) / (8 * E * I_x);
            else if (l.type === 'triangular') {
                totalDelta += ((p_min/12) * Math.pow(L_in, 4)) / (8 * E * I_x);
                totalDelta += ((p_tri/12) * Math.pow(L_in, 4)) / (30 * E * I_x);
            }
        } else {
            if (l.type === 'point') totalDelta += (p1 * Math.pow(L_in, 3)) / (48 * E * I_x);
            else if (l.type === 'udl') totalDelta += (5 * (p1/12) * Math.pow(L_in, 4)) / (384 * E * I_x);
            else if (l.type === 'triangular') {
                totalDelta += (5 * (p_min/12) * Math.pow(L_in, 4)) / (384 * E * I_x);
                totalDelta += (0.00652 * (p_tri/12) * Math.pow(L_in, 4)) / (E * I_x);
            }
        }
    });
    return totalDelta;
}

function calculateTheoreticalDeflectionEI(testLoads, L_ft, isCantilever) {
    let numerator = 0; // units: kip-ft^3
    testLoads.forEach(l => {
        let p1 = (l.dl || 0) + (l.ll || 0);
        let p2 = l.type === 'triangular' ? (l.dl2 || 0) + (l.ll2 || 0) : p1;
        
        let p_min = Math.min(p1, p2);
        let p_tri = Math.max(p1, p2) - p_min;

        if (isCantilever) {
            if (l.type === 'point') numerator += (p1 * Math.pow(L_ft, 3)) / 3;
            else if (l.type === 'udl') numerator += (p1 * Math.pow(L_ft, 3)) / 8; 
            else if (l.type === 'triangular') {
                numerator += (p_min * Math.pow(L_ft, 3)) / 8;
                numerator += (p_tri * Math.pow(L_ft, 3)) / 30;
            }
        } else {
            if (l.type === 'point') numerator += (p1 * Math.pow(L_ft, 3)) / 48;
            else if (l.type === 'udl') numerator += (5 * p1 * Math.pow(L_ft, 3)) / 384;
            else if (l.type === 'triangular') {
                numerator += (5 * p_min * Math.pow(L_ft, 3)) / 384;
                numerator += 0.00652 * p_tri * Math.pow(L_ft, 3);
            }
        }
    });
    return numerator;
}

// --- SOLVER & RESULTS LOGIC ---
function executeDesign() {
    if (loads.length === 0) { alert("Add at least one load."); return; }
    
    const considerDeflection = document.getElementById('consider-deflection')?.value || 'l360';
    const method = document.getElementById('design-method').value;
    const fy = parseFloat(document.getElementById('steel-grade').value);
    const L = parseFloat(document.getElementById('span-length').value);
    const E = 29000; 
    const L_in = L * 12;
    
    // Assign proper Deflection Allowances
    let delta_allow = 0;
    if (considerDeflection === 'l360') delta_allow = L_in / 360;
    else if (considerDeflection === 'l240') delta_allow = L_in / 240;
    else delta_allow = Infinity; 

    const phi = 0.9, omega = 1.67;
    const isCantilever = supports.length === 1 && supports[0].type === 'fixed';

    let factoredLoads = loads.map(l => ({ 
        ...l, 
        p: method === 'LRFD' ? Math.max(1.2 * l.dl + 1.6 * l.ll, 1.4 * l.dl) : l.dl + l.ll,
        p2: method === 'LRFD' ? Math.max(1.2 * l.dl2 + 1.6 * l.ll2, 1.4 * l.dl2) : (l.dl2 || 0) + (l.ll2 || 0)
    }));
    
    let initialMu = solveMoment(L, supports, factoredLoads);
    let Zreq_initial = method === 'LRFD' ? (initialMu * 12) / (phi * fy) : (initialMu * 12) / (fy / omega);

    let delta_Ix_product = calculateDeflection(loads, L_in, E, 1.0, isCantilever, considerDeflection);
    let Ixreq_initial = (considerDeflection !== 'no') ? (delta_Ix_product / delta_allow) : 0;

    let candidateSections = shapesDB.filter(s => s.zx >= Zreq_initial && s.ix >= Ixreq_initial).sort((a, b) => a.weight - b.weight);

    let passingSections = [];
    const lam_pf = 0.38 * Math.sqrt(E / fy), lam_rf = Math.sqrt(E / fy);

    for (let shape of candidateSections) {
        let sw_dl = shape.weight / 1000;
        let sw_factored = method === 'LRFD' ? 1.2 * sw_dl : sw_dl;
        
        let tempFactored = [...factoredLoads, { type: 'udl', p: sw_factored, p2: sw_factored, x1: 0, x2: L, dl: sw_dl, ll: 0 }];
        let newMu = solveMoment(L, supports, tempFactored);
        
        let Mn_in = 0, flangeStatus = "";
        if (shape.bf_2tf <= lam_pf) { Mn_in = fy * shape.zx; flangeStatus = "Compact"; }
        else if (shape.bf_2tf <= lam_rf) { Mn_in = (fy * shape.zx) - (fy * shape.zx - 0.7 * fy * shape.sx) * ((shape.bf_2tf - lam_pf) / (lam_rf - lam_pf)); flangeStatus = "Non-Compact"; }
        else { let kc = Math.min(Math.max(4 / Math.sqrt(shape.h_tw), 0.35), 0.76); Mn_in = (0.9 * E * kc * shape.sx) / Math.pow(shape.bf_2tf, 2); flangeStatus = "Slender"; }

        let capacity = method === 'LRFD' ? (Mn_in / 12) * phi : (Mn_in / 12) / omega;
        
        // Includes self-weight (which is DL). Deflection mode handles inclusion naturally.
        let delta_actual = considerDeflection !== 'no' ? calculateDeflection([...loads, { type: 'udl', dl: sw_dl, ll: 0, dl2: sw_dl, ll2: 0, x1: 0, x2: L }], L_in, E, shape.ix, isCantilever, considerDeflection) : 0;

        if (capacity >= newMu && (considerDeflection === 'no' || delta_actual <= delta_allow)) {
            passingSections.push({ ...shape, demandMu: newMu, capacity: capacity, flangeStatus: flangeStatus, delta_actual: delta_actual, Zreq_final: method === 'LRFD' ? (newMu * 12) / (phi * fy) : (newMu * 12) / (fy / omega) });
        }
        if (passingSections.length >= 5) break;
    }

    if(passingSections.length === 0) { alert("No sections found in database."); return; }

    const theoreticalEI = calculateTheoreticalDeflectionEI(loads, L, isCantilever);
    renderResultsToVisual(passingSections, method, L, theoreticalEI, considerDeflection, initialMu);
}

function solveMoment(L, supports, currentLoads) {
    let isCantilever = supports.length === 1 && supports[0].type === 'fixed';
    let maxM = 0;
    if (isCantilever) {
        let fixX = supports[0].x;
        currentLoads.forEach(l => {
            let p_min = Math.min(l.p, l.p2 || l.p);
            let p_tri = Math.max(l.p, l.p2 || l.p) - p_min;

            if (l.type === 'point') maxM += l.p * Math.abs(l.x1 - fixX);
            else if (l.type === 'udl') maxM += (l.p * Math.abs(l.x2 - l.x1)) * Math.abs(((l.x1 + l.x2) / 2) - fixX);
            else if (l.type === 'triangular') { 
                let span = Math.abs(l.x2 - l.x1); 
                maxM += (p_min * span) * Math.abs(((l.x1 + l.x2) / 2) - fixX);
                maxM += (0.5 * p_tri * span) * Math.abs((l.x1 + (2/3) * span) - fixX); 
            }
        });
        return maxM;
    }
    let sortedSups = [...supports].sort((a, b) => a.x - b.x);
    let spanL = sortedSups.length >= 2 ? sortedSups[1].x - sortedSups[0].x : L;
    currentLoads.forEach(l => {
        let p_min = Math.min(l.p, l.p2 || l.p);
        let p_tri = Math.max(l.p, l.p2 || l.p) - p_min;

        if (l.type === 'point') maxM += (l.p * spanL) / 4; 
        else if (l.type === 'udl') maxM += (l.p * Math.pow(spanL, 2)) / 8;
        else if (l.type === 'triangular') {
            maxM += (p_min * Math.pow(spanL, 2)) / 8; 
            maxM += (p_tri * Math.pow(spanL, 2)) / (9 * Math.sqrt(3)); 
        }
    });
    return maxM;
}

function renderResultsToVisual(results, method, L, theoreticalEI, considerDeflection, appliedMaxMu) {
    const container = document.getElementById('results-container');
    if (container) container.style.display = 'block';
    const grid = document.getElementById('results-grid');
    if (!grid) return;
    grid.style.display = 'flex'; grid.style.flexDirection = 'column'; grid.style.gap = '15px';
    
    let deflText = considerDeflection === 'l360' ? 'L/360 (Live Load)' : (considerDeflection === 'l240' ? 'L/240 (Total Load)' : 'Disabled');

    let globalHeader = `
        <div style="background: linear-gradient(90deg, #1e293b, #0f172a); border: 1px solid #00fcfc; border-radius: 8px; padding: 20px; margin-bottom: 20px; display: flex; justify-content: space-around; align-items: center; font-family: 'Inter', sans-serif;">
            <div style="text-align: center;">
                <div style="color: #5f6f81; font-size: 0.75rem; text-transform: uppercase; font-weight: 700; margin-bottom: 5px;">Applied Max Moment</div>
                <div style="color: #00fcfc; font-size: 1.4rem; font-weight: 800;">${appliedMaxMu.toFixed(2)} <span style="font-size: 0.9rem;">k-ft</span></div>
            </div>
            <div style="width: 1px; height: 40px; background: rgba(0, 252, 252, 0.2);"></div>
            <div style="text-align: center;">
                <div style="color: #5f6f81; font-size: 0.75rem; text-transform: uppercase; font-weight: 700; margin-bottom: 5px;">Theoretical Max Deflection</div>
                <div style="color: #00fcfc; font-size: 1.4rem; font-weight: 800;">${theoreticalEI.toFixed(2)} / EI <span style="font-size: 0.9rem;">kip-ft³</span></div>
            </div>
        </div>`;

    grid.innerHTML = globalHeader + results.map((res, i) => `
        <div style="background: rgba(255, 255, 255, 0.01); border: 1px solid #334155; border-radius: 8px; padding: 20px 25px;">
            <div style="font-size: 1.4rem; font-weight: 700; color: #00fcfc; margin-bottom: 15px;"><span style="color:#fff;">#${i + 1}:</span> ${res.name}</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 20px; background: rgba(255,255,255,0.03); padding: 15px; border-radius: 6px;">
                <div><div style="color:#5f6f81; font-size:0.65rem; font-weight:700;">PROPERTIES</div><div style="color:#fff; font-size:0.85rem; line-height:1.6;">Z<sub>x</sub>: <b>${res.zx}</b> in³<br>I<sub>x</sub>: <b>${res.ix}</b> in⁴</div></div>
                <div style="border-left:1px solid #334155; padding-left:10px;"><div style="color:#5f6f81; font-size:0.65rem; font-weight:700;">FLANGE</div><div style="color:#fff; font-size:0.85rem; line-height:1.6;">${res.flangeStatus}<br>λ: ${res.bf_2tf.toFixed(2)}</div></div>
                <div style="border-left:1px solid #334155; padding-left:10px;"><div style="color:#5f6f81; font-size:0.65rem; font-weight:700;">DEFLECTION</div><div style="color:#fff; font-size:0.85rem; line-height:1.6;">Actual: <b>${considerDeflection !== 'no' ? res.delta_actual.toFixed(3) + '"' : 'N/A'}</b></div></div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(63, 185, 80, 0.1); padding: 10px 15px; border-radius: 4px; border: 1px solid rgba(63, 185, 80, 0.3);">
                <div style="color:#fff; font-size:0.85rem;">Capacity: <b>${res.capacity.toFixed(2)}</b> k-ft vs Demand: <b>${res.demandMu.toFixed(2)}</b> k-ft</div>
                <div style="color:#3fb950; font-weight:800; font-size:0.9rem;">PASS ✔ <span style="font-size:0.65rem; color:#fff; font-weight: 500;">(${deflText})</span></div>
            </div>
        </div>`).join('');
}

// Window Load triggers injections (Option B implementation)
window.addEventListener('load', () => { 
    
    // 1. Inject Deflection Logic UI dynamically
    if (!document.getElementById('consider-deflection-container')) {
        const wrap = document.createElement('div');
        wrap.id = 'consider-deflection-container';
        wrap.style = "margin: 15px 0; color: white; font-family: sans-serif;";
        wrap.innerHTML = `<label style="font-weight: bold; margin-right: 10px;">Enforce Deflection?</label>
            <select id="consider-deflection" style="padding: 5px; border-radius: 4px; background: #1e293b; color: #fff; border: 1px solid #334155;">
                <option value="l360">Yes - L/360 (Live Load Only)</option>
                <option value="l240">Yes - L/240 (Total Load)</option>
                <option value="no">No</option>
            </select>`;
        document.getElementById('btn-execute')?.insertAdjacentElement('beforebegin', wrap);
    }

    // 2. Clear out and populate the Steel Grade Dropdown dynamically
    const steelSelect = document.getElementById('steel-grade');
    if (steelSelect) {
        steelSelect.innerHTML = steelGradesData.map(g => `<option value="${g.fy}">${g.name} (${g.fy} ksi)</option>`).join('');
        // Automatically default selection to A992 (50 ksi)
        for (let i = 0; i < steelSelect.options.length; i++) {
            if (steelSelect.options[i].text.includes("A992")) steelSelect.selectedIndex = i;
        }
    }

    updateUI(); 
});
window.addEventListener('resize', drawCanvas);
