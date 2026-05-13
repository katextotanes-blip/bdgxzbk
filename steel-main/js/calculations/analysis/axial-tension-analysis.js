let csvData = [];
let headers = [];
let reportData = null;

const getCol = (name) => headers.indexOf(name);

// UI Toggles
document.getElementById('includeBlockShear').addEventListener('change', function() {
    document.getElementById('blockShearInputs').style.display = this.checked ? 'block' : 'none';
});

document.getElementById('staggerToggle').addEventListener('change', function() {
    document.getElementById('staggerInputs').style.display = this.value === 'staggered' ? 'block' : 'none';
});

async function loadAISCData() {
    try {
        const response = await fetch('../../data/aisc-shapes-database-v160-2.csv');
        const text = await response.text();
        const lines = text.split('\n').filter(line => line.trim() !== "");
        csvData = lines.map(line => line.split(',').map(cell => cell.trim().replace(/"/g, '')));
        headers = csvData[0];
        initDropdownLogic();
    } catch (err) { console.error("Database Error", err); }
}

function initDropdownLogic() {
    const groupSelect = document.getElementById('shapeGroup');
    const depthSelect = document.getElementById('depth');
    const memberSelect = document.getElementById('memberSelect');
    const typeIdx = getCol("Type");
    const labelIdx = getCol("AISC_Manual_Label");

    groupSelect.addEventListener('change', () => {
        const selectedType = groupSelect.value;
        if (!selectedType) return;
        const families = [...new Set(csvData.slice(1).filter(r => r[typeIdx] === selectedType).map(r => r[labelIdx].split('X')[0].trim()))].sort((a,b) => a.localeCompare(b, undefined, {numeric:true}));
        depthSelect.innerHTML = '<option value="">-- Select --</option>' + families.map(f => `<option value="${f}">${f}</option>`).join('');
        depthSelect.disabled = false;
    });

    depthSelect.addEventListener('change', () => {
        const members = csvData.slice(1).filter(r => r[labelIdx].startsWith(depthSelect.value));
        memberSelect.innerHTML = '<option value="">-- Select --</option>' + members.map(r => `<option value="${r[labelIdx]}">${r[labelIdx]}</option>`).join('');
        memberSelect.disabled = false;
    });
}

document.getElementById('calcBtn').addEventListener('click', () => {
    const method = document.getElementById('designMethod').value;
    const selectedMember = document.getElementById('memberSelect').value;
    const row = csvData.find(r => r[getCol("AISC_Manual_Label")] === selectedMember);
    if (!row) return alert("Please select a steel section.");

    const gradeData = document.getElementById('steelGrade').value.split(',');
    const Fy = parseFloat(gradeData[0]);
    const Fu = parseFloat(gradeData[1]);
    const Ag = parseFloat(row[getCol("A")]);
    const t_eff = parseFloat(row[getCol("tf")]) || parseFloat(row[getCol("tw")]);
    const r_min = Math.min(parseFloat(row[getCol("rx")]), parseFloat(row[getCol("ry")]));

    // Limit State 1: Tensile Yielding
    const Pn_yield = Fy * Ag;
    const capYield = (method === 'LRFD') ? 0.9 * Pn_yield : Pn_yield / 1.67;

    // Limit State 2: Tensile Fracture
    const U = parseFloat(document.getElementById('uValue').value) || 1.0;
    const holeD = parseFloat(document.getElementById('boltDiam').value) + parseFloat(document.getElementById('holeType').value);
    const boltRows = parseInt(document.getElementById('boltRows').value) || 0;
    
    let An = Ag - (boltRows * holeD * t_eff);
    if (document.getElementById('staggerToggle').value === 'staggered') {
        const s = parseFloat(document.getElementById('pitch_s').value) || 0;
        const g = parseFloat(document.getElementById('gage_g').value) || 1;
        const numDiag = parseInt(document.getElementById('numDiagonals').value) || 0;
        An += ((Math.pow(s, 2)) / (4 * g)) * t_eff * numDiag;
    }

    const Ae = An * U;
    const Pn_fracture = Fu * Ae;
    const capFracture = (method === 'LRFD') ? 0.75 * Pn_fracture : Pn_fracture / 2.0;

    // Limit State 3: Block Shear
    let capBS = null; 
    const showBlockShear = document.getElementById('includeBlockShear').checked;

    if (showBlockShear) {
        const Ls = parseFloat(document.getElementById('L_shear').value) || 0;
        const ns = parseFloat(document.getElementById('n_shear').value) || 0;
        const Lt = parseFloat(document.getElementById('L_tension').value) || 0;
        const nt = parseFloat(document.getElementById('n_tension').value) || 0;
        const Ubs = parseFloat(document.getElementById('Ubs').value) || 1.0;
        
        // Areas (Net and Gross)
        const Agv = Ls * t_eff;
        const Anv = Math.max(0, (Ls - (ns * holeD)) * t_eff);
        const Ant = Math.max(0, (Lt - (nt * holeD)) * t_eff);
        
        // AISC J4.3 Nominal Strength
        const Rn = Math.min(
            (0.6 * Fu * Anv) + (Ubs * Fu * Ant), 
            (0.6 * Fy * Agv) + (Ubs * Fu * Ant)
        );
        
        capBS = (method === 'LRFD') ? 0.75 * Rn : Rn / 2.0;
    }

    // --- GOVERNING LOGIC ---
    // Start with smaller of Yielding or Fracture
    let governingValue = capYield;
    let limitStateText = "Tensile Yielding";

    if (capFracture < governingValue) {
        governingValue = capFracture;
        limitStateText = "Tensile Fracture";
    }

    // Only allow Block Shear to govern if it's strictly smaller than the current governing
    if (showBlockShear && capBS !== null && capBS > 0.1) {
        if (capBS < (governingValue - 0.01)) { // 0.01 tolerance for precision
            governingValue = capBS;
            limitStateText = "Block Shear";
        }
    }

    // Slenderness L/r
    const lengthInches = (parseFloat(document.getElementById('memberLength').value) || 0) * 12;
    const slenderness = lengthInches / r_min;

    reportData = { 
        selectedMember, method, capYield, capFracture, capBS, 
        governing: governingValue, 
        limitStateText: limitStateText, 
        Fy, Fu, Ag, An, Ae, slenderness, showBlockShear
    };
    
    displayOutput(reportData);
});

function displayOutput(data) {
    const output = document.getElementById('output');
    const LrClass = data.slenderness > 300 ? 'unsafe' : 'safe';
    const methodLabel = data.method === 'LRFD' ? 'φPn' : 'Pn/Ω';

    let resultsHtml = `
        <div class="new-results-grid">
            <div class="grid-cell">
                <div class="grid-label">Available Strength (${methodLabel}):</div>
                <div class="grid-box governing">${data.governing.toFixed(2)} kips</div>
            </div>
            <div class="grid-cell">
                <div class="grid-label">Governing Limit State:</div>
                <div class="grid-box">${data.limitStateText}</div>
            </div>
    `;

    if (data.showBlockShear && data.capBS !== null) {
        resultsHtml += `
            <div class="grid-cell">
                <div class="grid-label">Block Shear Strength:</div>
                <div class="grid-box">${data.capBS.toFixed(2)} kips</div>
            </div>
        `;
    }

    resultsHtml += `
            <div class="grid-cell">
                <div class="grid-label">Effective Net Area (Ae):</div>
                <div class="grid-box">${data.Ae.toFixed(3)} in²</div>
            </div>
            <div class="grid-cell">
                <div class="grid-label">Slenderness (L/r):</div>
                <div class="grid-box ${LrClass}">${data.slenderness.toFixed(1)}</div>
            </div>
        </div>
    `;

    output.innerHTML = resultsHtml;
    document.getElementById('printBtn').style.display = 'block';
}
// --- PRINT REPORT FUNCTIONALITY ---
document.getElementById('printBtn').addEventListener('click', () => {
    if (!reportData) return;

    const printWindow = window.open('', '_blank');
    const d = new Date();
    const dateStr = `${d.getMonth()+1}/${d.getDate()}/${d.getFullYear()}`;

    // Inline CSS for the Print Report to ensure it looks formal
    const reportHtml = `
    <html>
    <head>
        <title>Report - ${reportData.selectedMember}</title>
        <style>
            body { font-family: 'Segoe UI', sans-serif; color: #333; padding: 40px; line-height: 1.5; }
            .header { border-bottom: 2px solid #2563eb; padding-bottom: 10px; margin-bottom: 30px; display: flex; justify-content: space-between; }
            .title { font-size: 24px; font-weight: bold; color: #1e3a8a; }
            .section { margin-bottom: 25px; }
            .section-title { background: #f1f5f9; padding: 8px; font-weight: bold; text-transform: uppercase; border-left: 4px solid #2563eb; margin-bottom: 15px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; }
            th { background: #f8fafc; }
            .governing { background: #fff7ed; font-weight: bold; color: #c2410c; }
            .footer { margin-top: 50px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }
        </style>
    </head>
    <body>
        <div class="header">
            <div>
                <div class="title">Axial Tension Analysis Report</div>
                <div>AISC 15th Edition | ${reportData.method} Methodology</div>
            </div>
            <div style="text-align: right;">Date: ${dateStr}</div>
        </div>

        <div class="section">
            <div class="section-title">Member Information</div>
            <table>
                <tr><th>Selected Shape</th><td>${reportData.selectedMember}</td></tr>
                <tr><th>Steel Grade</th><td>Fy = ${reportData.Fy} ksi, Fu = ${reportData.Fu} ksi</td></tr>
                <tr><th>Gross Area (Ag)</th><td>${reportData.Ag} in²</td></tr>
            </table>
        </div>

        <div class="section">
            <div class="section-title">Limit State Results</div>
            <table>
                <thead>
                    <tr>
                        <th>Limit State</th>
                        <th>Nominal Strength (Pn)</th>
                        <th>Available Strength</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Tensile Yielding</td>
                        <td>${(reportData.capYield / (reportData.method === 'LRFD' ? 0.9 : 1/1.67)).toFixed(2)} kips</td>
                        <td>${reportData.capYield.toFixed(2)} kips</td>
                    </tr>
                    <tr>
                        <td>Tensile Fracture</td>
                        <td>${(reportData.capFracture / (reportData.method === 'LRFD' ? 0.75 : 0.5)).toFixed(2)} kips</td>
                        <td>${reportData.capFracture.toFixed(2)} kips</td>
                    </tr>
                    ${reportData.showBlockShear ? `<tr><td>Block Shear</td><td>-</td><td>${reportData.capBS.toFixed(2)} kips</td></tr>` : ''}
                    <tr class="governing">
                        <td>GOVERNING CAPACITY</td>
                        <td>-</td>
                        <td>${reportData.governing.toFixed(2)} kips (${reportData.limitStateText})</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="section">
            <div class="section-title">Slenderness Check</div>
            <p>Calculated L/r: <strong>${reportData.slenderness.toFixed(2)}</strong> (Max Limit: 300)</p>
            <p>Status: ${reportData.slenderness <= 300 ? 'SAFE' : 'UNSAFE - Consider shorter length or larger radius of gyration'}</p>
        </div>

        <div class="footer">
            Steel Design App - Professional Calculation Report
        </div>
    </body>
    </html>`;

    printWindow.document.write(reportHtml);
    printWindow.document.close();
    printWindow.print();
});
window.onload = loadAISCData;
