// axial-tension-design.js
let csvData = [];
let headers = [];

async function loadAISCData() {
    try {
        const response = await fetch('../../data/aisc-shapes-database-v160-2.csv');
        const text = await response.text();
        const lines = text.split('\n').filter(l => l.trim() !== "");
        // Handle CSV parsing for standard comma-separated AISC databases
        csvData = lines.map(line => line.split(',').map(c => c.trim().replace(/"/g, '')));
        headers = csvData[0];
    } catch (err) {
        console.error("Critical Database Error:", err);
    }
}

const getIdx = (name) => headers.findIndex(h => h.toLowerCase() === name.toLowerCase());

document.getElementById('calcBtn').addEventListener('click', () => {
    // --- 1. USER INPUTS (Step 1 & 2) ---
    const method = document.getElementById('designMethod').value;
    const [Fy, Fu] = document.getElementById('steelGrade').value.split(',').map(Number);
    const DL = parseFloat(document.getElementById('deadLoad').value) || 0;
    const LL = parseFloat(document.getElementById('liveLoad').value) || 0;
    const L_ft = parseFloat(document.getElementById('memberLength').value) || 0;
    const L_in = L_ft * 12;
    const shapeType = document.getElementById('shapeGroup').value;

    // Connection Details
    const U = parseFloat(document.getElementById('uValue').value) || 0.85;
    const boltD = parseFloat(document.getElementById('boltDiam').value) || 0;
    const holeInc = parseFloat(document.getElementById('holeType').value) || 0.125;
    const nHoles = parseInt(document.getElementById('boltRows').value) || 0;

    // --- STEP 1: CALCULATE REQUIRED LOAD ---
    const demand = (method === 'LRFD') ? (1.2 * DL + 1.6 * LL) : (DL + LL);

    // --- STEP 3: GEOMETRIC CONSTRAINTS ---
    const rMinReq = L_in / 300;

    // --- STEP 4: PRELIMINARY AREA ESTIMATION ---
    // We estimate Ag_target based on Yielding and a Rupture guess (assuming An = 0.85Ag)
    const efficiencyAssumed = 0.85;
    let Ag_Yield_Req, Ag_Rupture_Req;

    if (method === 'LRFD') {
        Ag_Yield_Req = demand / (0.9 * Fy);
        Ag_Rupture_Req = demand / (0.75 * Fu * U * efficiencyAssumed);
    } else {
        Ag_Yield_Req = (demand * 1.67) / Fy;
        Ag_Rupture_Req = (demand * 2.0) / (Fu * U * efficiencyAssumed);
    }
    const Ag_target = Math.max(Ag_Yield_Req, Ag_Rupture_Req);

    // --- 2. DATABASE MAPPING ---
    const idx = {
        label: getIdx("AISC_Manual_Label"),
        type: getIdx("Type"),
        ag: getIdx("A"),
        w: getIdx("W"),
        tf: getIdx("tf"), 
        tw: getIdx("tw"),
        t: getIdx("t"),  
        tdes: getIdx("tdes"), 
        rx: getIdx("rx"),
        ry: getIdx("ry"),
        rz: getIdx("rz")
    };

    let candidates = [];

    // --- STEP 5: THE CALCULATION LOOP (SCANNING) ---
    csvData.slice(1).forEach(row => {
        if (row[idx.type] !== shapeType) return;

        const Ag = parseFloat(row[idx.ag]);
        const W = parseFloat(row[idx.w]);
        
        // Skip sections that don't meet our preliminary Ag target to save processing time
        if (Ag < Ag_target * 0.95) return; // 5% buffer for efficiency variations

        // Determine critical thickness (t) for rupture calc
        let t = 0;
        if (["W", "C", "MC"].includes(shapeType)) {
            t = parseFloat(row[idx.tf]); 
        } else if (shapeType === "L") {
            t = parseFloat(row[idx.t]);
        } else if (shapeType.includes("HSS")) {
            t = parseFloat(row[idx.tdes]);
        } else {
            t = parseFloat(row[idx.t]) || parseFloat(row[idx.tf]) || 0;
        }

        // Determine min radius (r)
        const rx = parseFloat(row[idx.rx]) || 0;
        const ry = parseFloat(row[idx.ry]) || 0;
        const rz = parseFloat(row[idx.rz]) || ry; 
        const rMin = Math.min(rx, ry, rz);

        // Slenderness Check (Step 4 requirement)
        if (rMin < rMinReq) return;

        // --- STEP 6: FINAL STRENGTH CHECK ---
        // 1. Tensile Yielding
        const Pn_yield = Fy * Ag;
        const phiYield = (method === 'LRFD') ? 0.90 : (1 / 1.67);
        const yieldCap = Pn_yield * phiYield;

        // 2. Tensile Rupture
        const An = Ag - (nHoles * (boltD + holeInc) * t);
        const Ae = An * U;
        const Pn_rupture = Fu * Ae;
        const phiRupture = (method === 'LRFD') ? 0.75 : (1 / 2.0);
        const ruptureCap = Pn_rupture * phiRupture;

        const capacity = Math.min(yieldCap, ruptureCap);

        // Final Filter
        if (capacity >= demand) {
            candidates.push({
                label: row[idx.label],
                weight: W,
                ag: Ag,
                ae: Ae,
                lr: L_in / rMin,
                capacity: capacity,
                governing: yieldCap < ruptureCap ? "Yielding" : "Rupture"
            });
        }
    });

    // Sort by Weight (Lightest) as per prompt requirement
    candidates.sort((a, b) => a.weight - b.weight || b.lr - a.lr);

    // --- 5. RENDER RESULTS ---
    renderResults(candidates, demand);
});

function renderResults(candidates, demand) {
    const output = document.getElementById('output');
    if (candidates.length > 0) {
        const best = candidates[0];
        const dc = demand / best.capacity;
        output.innerHTML = `
            <div class="new-results-grid">
                <div class="grid-cell" style="grid-column: span 2; border-bottom: 2px solid #444;">
                    <div class="grid-label">LIGHTEST SAFE SECTION:</div>
                    <div class="grid-box governing" style="font-size: 1.8rem; color: #00ff88;">${best.label}</div>
                </div>
                <div class="grid-cell">
                    <div class="grid-label">Required Load:</div>
                    <div class="grid-box">${demand.toFixed(2)} kips</div>
                </div>
                <div class="grid-cell">
                    <div class="grid-label">Design Strength:</div>
                    <div class="grid-box">${best.capacity.toFixed(2)} kips</div>
                </div>
                <div class="grid-cell">
                    <div class="grid-label">D/C Ratio:</div>
                    <div class="grid-box" style="color: ${dc > 0.9 ? '#ff9800' : '#00ff88'}">${dc.toFixed(3)}</div>
                </div>
                <div class="grid-cell">
                    <div class="grid-label">L/r (Max 300):</div>
                    <div class="grid-box">${best.lr.toFixed(1)}</div>
                </div>
                <div class="grid-cell">
                    <div class="grid-label">Governing State:</div>
                    <div class="grid-box">${best.governing}</div>
                </div>
            </div>
        `;
        document.getElementById('printBtn').style.display = 'block';
    } else {
        output.innerHTML = "<div class='grid-box unsafe'>No sections found. Try a larger shape group or check slenderness.</div>";
    }
}

window.onload = loadAISCData;
