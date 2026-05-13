// --- DATABASE ---
const sectionsData = [
    { name: "W14X873", Ag: 257, lamF: 1.71, lamW: 2.89, rx: 8.39, ry: 4.9 },
    { name: "W14X808", Ag: 238, lamF: 1.82, lamW: 3.04, rx: 8.17, ry: 4.83 },
    { name: "W14X730", Ag: 215, lamF: 1.82, lamW: 3.71, rx: 8.17, ry: 4.69 },
    { name: "W14X665", Ag: 196, lamF: 1.95, lamW: 4.03, rx: 7.98, ry: 4.62 },
    { name: "W14X605", Ag: 178, lamF: 2.09, lamW: 4.39, rx: 7.8, ry: 4.55 },
    { name: "W14X550", Ag: 162, lamF: 2.25, lamW: 4.79, rx: 7.63, ry: 4.49 },
    { name: "W14X500", Ag: 147, lamF: 2.43, lamW: 5.21, rx: 7.48, ry: 4.43 },
    { name: "W14X455", Ag: 134, lamF: 2.62, lamW: 5.66, rx: 7.33, ry: 4.38 },
    { name: "W14X426", Ag: 125, lamF: 2.75, lamW: 6.08, rx: 7.26, ry: 4.34 },
    { name: "W14X398", Ag: 117, lamF: 2.92, lamW: 6.44, rx: 7.16, ry: 4.31 },
    { name: "W14X370", Ag: 109, lamF: 3.1, lamW: 6.89, rx: 7.07, ry: 4.27 },
    { name: "W14X342", Ag: 101, lamF: 3.31, lamW: 7.41, rx: 6.98, ry: 4.24 },
    { name: "W14X311", Ag: 91.4, lamF: 3.59, lamW: 8.09, rx: 6.88, ry: 4.2 },
    { name: "W14X283", Ag: 83.3, lamF: 3.89, lamW: 8.84, rx: 6.79, ry: 4.17 },
    { name: "W14X257", Ag: 75.6, lamF: 4.23, lamW: 9.71, rx: 6.71, ry: 4.13 },
    { name: "W14X233", Ag: 68.5, lamF: 4.62, lamW: 10.7, rx: 6.63, ry: 4.1 },
    { name: "W14X211", Ag: 62, lamF: 5.06, lamW: 11.6, rx: 6.55, ry: 4.07 },
    { name: "W14X193", Ag: 56.8, lamF: 5.45, lamW: 12.8, rx: 6.5, ry: 4.05 },
    { name: "W14X176", Ag: 51.8, lamF: 5.97, lamW: 13.7, rx: 6.43, ry: 4.02 },
    { name: "W14X159", Ag: 46.7, lamF: 6.54, lamW: 15.3, rx: 6.38, ry: 4 },
    { name: "W14X145", Ag: 42.7, lamF: 7.11, lamW: 16.8, rx: 6.33, ry: 3.98 },
    { name: "W14X132", Ag: 38.8, lamF: 7.15, lamW: 17.7, rx: 6.28, ry: 3.76 },
    { name: "W14X120", Ag: 35.3, lamF: 7.8, lamW: 19.3, rx: 6.24, ry: 3.74 },
    { name: "W14X109", Ag: 32, lamF: 8.49, lamW: 21.7, rx: 6.22, ry: 3.73 },
    { name: "W14X99", Ag: 29.1, lamF: 9.34, lamW: 23.5, rx: 6.17, ry: 3.71 },
    { name: "W14X90", Ag: 26.5, lamF: 10.2, lamW: 25.9, rx: 6.14, ry: 3.7 },
    { name: "W14X82", Ag: 24, lamF: 5.92, lamW: 22.4, rx: 6.05, ry: 2.48 },
    { name: "W14X74", Ag: 21.8, lamF: 6.41, lamW: 25.4, rx: 6.04, ry: 2.48 },
    { name: "W14X68", Ag: 20, lamF: 6.97, lamW: 27.5, rx: 6.01, ry: 2.46 },
    { name: "W14X61", Ag: 17.9, lamF: 7.75, lamW: 30.4, rx: 5.98, ry: 2.45 },
    { name: "W14X53", Ag: 15.6, lamF: 6.11, lamW: 30.9, rx: 5.89, ry: 1.92 },
    { name: "W14X48", Ag: 14.1, lamF: 6.75, lamW: 33.6, rx: 5.85, ry: 1.91 },
    { name: "W14X43", Ag: 12.6, lamF: 7.54, lamW: 37.4, rx: 5.82, ry: 1.89 },
    { name: "W14X38", Ag: 11.2, lamF: 6.57, lamW: 39.6, rx: 5.87, ry: 1.55 },
    { name: "W14X34", Ag: 10, lamF: 7.41, lamW: 43.1, rx: 5.83, ry: 1.53 },
    { name: "W14X30", Ag: 8.85, lamF: 8.74, lamW: 45.4, rx: 5.73, ry: 1.49 },
    { name: "W14X26", Ag: 7.69, lamF: 5.98, lamW: 48.1, rx: 5.65, ry: 1.08 },
    { name: "W14X22", Ag: 6.49, lamF: 7.46, lamW: 53.3, rx: 5.54, ry: 1.04 },
    { name: "W12X336", Ag: 98.9, lamF: 2.26, lamW: 5.47, rx: 6.41, ry: 3.47 },
    { name: "W12X305", Ag: 89.5, lamF: 2.45, lamW: 5.98, rx: 6.29, ry: 3.42 },
    { name: "W12X279", Ag: 81.9, lamF: 2.66, lamW: 6.35, rx: 6.16, ry: 3.38 },
    { name: "W12X252", Ag: 74.1, lamF: 2.89, lamW: 6.96, rx: 6.06, ry: 3.34 },
    { name: "W12X230", Ag: 67.7, lamF: 3.11, lamW: 7.56, rx: 5.97, ry: 3.31 },
    { name: "W12X210", Ag: 61.8, lamF: 3.37, lamW: 8.23, rx: 5.89, ry: 3.28 },
    { name: "W12X190", Ag: 56, lamF: 3.65, lamW: 9.16, rx: 5.82, ry: 3.25 },
    { name: "W12X170", Ag: 50, lamF: 4.03, lamW: 10.1, rx: 5.74, ry: 3.22 },
    { name: "W12X152", Ag: 44.7, lamF: 4.46, lamW: 11.2, rx: 5.66, ry: 3.19 },
    { name: "W12X136", Ag: 39.9, lamF: 4.96, lamW: 12.3, rx: 5.58, ry: 3.16 },
    { name: "W12X120", Ag: 35.2, lamF: 5.57, lamW: 13.7, rx: 5.51, ry: 3.13 },
    { name: "W12X106", Ag: 31.2, lamF: 6.17, lamW: 15.9, rx: 5.47, ry: 3.11 },
    { name: "W12X96", Ag: 28.2, lamF: 6.76, lamW: 17.7, rx: 5.44, ry: 3.09 },
    { name: "W12X87", Ag: 25.6, lamF: 7.48, lamW: 18.9, rx: 5.38, ry: 3.07 },
    { name: "W12X79", Ag: 23.2, lamF: 8.22, lamW: 20.7, rx: 5.34, ry: 3.05 },
    { name: "W12X72", Ag: 21.1, lamF: 8.99, lamW: 22.6, rx: 5.31, ry: 3.04 },
    { name: "W12X65", Ag: 19.1, lamF: 9.92, lamW: 24.9, rx: 5.28, ry: 3.02 },
    { name: "W12X58", Ag: 17, lamF: 7.82, lamW: 27, rx: 5.28, ry: 2.51 },
    { name: "W12X53", Ag: 15.6, lamF: 8.69, lamW: 28.1, rx: 5.23, ry: 2.48 },
    { name: "W12X50", Ag: 14.6, lamF: 6.31, lamW: 26.8, rx: 5.18, ry: 1.96 },
    { name: "W12X45", Ag: 13.1, lamF: 7, lamW: 29.6, rx: 5.15, ry: 1.95 },
    { name: "W12X40", Ag: 11.7, lamF: 7.77, lamW: 33.6, rx: 5.13, ry: 1.94 },
    { name: "W12X35", Ag: 10.3, lamF: 6.31, lamW: 36.2, rx: 5.25, ry: 1.54 },
    { name: "W12X30", Ag: 8.79, lamF: 7.41, lamW: 41.8, rx: 5.21, ry: 1.52 },
    { name: "W12X26", Ag: 7.65, lamF: 8.54, lamW: 47.2, rx: 5.17, ry: 1.51 },
    { name: "W12X22", Ag: 6.48, lamF: 4.74, lamW: 41.8, rx: 4.91, ry: 0.848 },
    { name: "W12X19", Ag: 5.57, lamF: 5.72, lamW: 46.2, rx: 4.82, ry: 0.822 },
    { name: "W12X16", Ag: 4.71, lamF: 7.53, lamW: 49.4, rx: 4.67, ry: 0.773 },
    { name: "W12X14", Ag: 4.16, lamF: 8.82, lamW: 54.3, rx: 4.62, ry: 0.753 },
    { name: "W10X112", Ag: 32.9, lamF: 4.17, lamW: 10.4, rx: 4.66, ry: 2.68 },
    { name: "W10X100", Ag: 29.3, lamF: 4.62, lamW: 11.6, rx: 4.6, ry: 2.65 },
    { name: "W10X88", Ag: 26, lamF: 5.18, lamW: 13, rx: 4.54, ry: 2.63 },
    { name: "W10X77", Ag: 22.7, lamF: 5.86, lamW: 14.8, rx: 4.49, ry: 2.6 },
    { name: "W10X68", Ag: 19.9, lamF: 6.58, lamW: 16.7, rx: 4.44, ry: 2.59 },
    { name: "W10X60", Ag: 17.7, lamF: 7.41, lamW: 18.7, rx: 4.39, ry: 2.57 },
    { name: "W10X54", Ag: 15.8, lamF: 8.15, lamW: 21.2, rx: 4.37, ry: 2.56 },
    { name: "W10X49", Ag: 14.4, lamF: 8.93, lamW: 23.1, rx: 4.35, ry: 2.54 },
    { name: "W10X45", Ag: 13.3, lamF: 6.47, lamW: 22.5, rx: 4.32, ry: 2.01 },
    { name: "W10X39", Ag: 11.5, lamF: 7.53, lamW: 25, rx: 4.27, ry: 1.98 },
    { name: "W10X33", Ag: 9.71, lamF: 9.15, lamW: 27.1, rx: 4.19, ry: 1.94 },
    { name: "W10X30", Ag: 8.84, lamF: 5.7, lamW: 29.5, rx: 4.38, ry: 1.37 },
    { name: "W10X26", Ag: 7.61, lamF: 6.56, lamW: 34, rx: 4.35, ry: 1.36 },
    { name: "W10X22", Ag: 6.49, lamF: 7.99, lamW: 36.9, rx: 4.27, ry: 1.33 },
    { name: "W10X19", Ag: 5.62, lamF: 5.09, lamW: 35.4, rx: 4.14, ry: 0.874 },
    { name: "W10X17", Ag: 4.99, lamF: 6.08, lamW: 36.9, rx: 4.05, ry: 0.845 },
    { name: "W10X15", Ag: 4.41, lamF: 7.41, lamW: 38.5, rx: 3.95, ry: 0.81 },
    { name: "W10X12", Ag: 3.54, lamF: 9.43, lamW: 46.6, rx: 3.9, ry: 0.785 },
    { name: "W8X67", Ag: 19.7, lamF: 4.43, lamW: 11.1, rx: 3.72, ry: 2.12 },
    { name: "W8X58", Ag: 17.1, lamF: 5.07, lamW: 12.4, rx: 3.65, ry: 2.1 },
    { name: "W8X48", Ag: 14.1, lamF: 5.92, lamW: 15.9, rx: 3.61, ry: 2.08 },
    { name: "W8X40", Ag: 11.7, lamF: 7.21, lamW: 17.6, rx: 3.53, ry: 2.04 },
    { name: "W8X35", Ag: 10.3, lamF: 8.1, lamW: 20.5, rx: 3.51, ry: 2.03 },
    { name: "W8X31", Ag: 9.13, lamF: 9.19, lamW: 22.3, rx: 3.47, ry: 2.02 },
    { name: "W8X28", Ag: 8.25, lamF: 7.03, lamW: 22.3, rx: 3.45, ry: 1.62 },
    { name: "W8X24", Ag: 7.08, lamF: 8.12, lamW: 25.9, rx: 3.42, ry: 1.61 },
    { name: "W8X21", Ag: 6.16, lamF: 6.59, lamW: 27.5, rx: 3.49, ry: 1.26 },
    { name: "W8X18", Ag: 5.26, lamF: 7.95, lamW: 29.9, rx: 3.43, ry: 1.23 },
    { name: "W8X15", Ag: 4.44, lamF: 6.37, lamW: 28.1, rx: 3.29, ry: 0.876 },
    { name: "W8X13", Ag: 3.84, lamF: 7.84, lamW: 29.9, rx: 3.21, ry: 0.843 },
    { name: "W8X10", Ag: 2.96, lamF: 9.61, lamW: 40.5, rx: 3.22, ry: 0.841 }
];

let braceCount = 0;
let currentSelectedShape = '';

// --- INITIALIZATION ---
window.onload = () => { 
    addBracePoint(15.0, "Pinned", "Both"); 
    addBracePoint(30.0, "Pinned", "Both");
    updateVisuals(); 
};

// --- DROPDOWN LOGIC ---
function populateShapes() {
    const family = document.getElementById('sectionFamily').value;
    const shapeSelect = document.getElementById('specificShape');
    shapeSelect.innerHTML = '<option value="" selected disabled>-Select Shape-</option>';
    
    if(!family) return;

    sectionsData.forEach(sec => {
        if(sec.name.startsWith(family)) {
            const opt = document.createElement('option');
            opt.value = sec.name;
            opt.textContent = sec.name;
            shapeSelect.appendChild(opt);
        }
    });
    
    document.getElementById('sectionPropertiesDisplay').style.display = 'none';
}

function displayProperties() {
    const shapeName = document.getElementById('specificShape').value;
    const propsDiv = document.getElementById('sectionPropertiesDisplay');
    
    if(!shapeName) {
        propsDiv.style.display = 'none';
        return;
    }

    const sec = sectionsData.find(s => s.name === shapeName);
    currentSelectedShape = sec.name;

    propsDiv.innerHTML = `
        <div class="prop-item">Ag: <span>${sec.Ag} in²</span></div>
        <div class="prop-item">rx: <span>${sec.rx} in</span></div>
        <div class="prop-item">ry: <span>${sec.ry} in</span></div>
        <div class="prop-item">λf: <span>${sec.lamF}</span></div>
        <div class="prop-item">λw: <span>${sec.lamW}</span></div>
    `;
    propsDiv.style.display = 'flex';
}

// --- VISUALIZATION LOGIC ---
function addBracePoint(elev = '', support = 'Pinned', axis = 'Both') {
    braceCount++;
    const container = document.getElementById('bracingContainer');
    const div = document.createElement('div');
    div.className = 'brace-row';
    div.id = 'brace-' + braceCount;
    
    div.innerHTML = `
        <input type="number" class="b-elev" placeholder="Elev (ft)" step="0.5" value="${elev}" oninput="updateVisuals()">
        <select class="b-support" onchange="updateVisuals()">
            <option value="Pinned" ${support === 'Pinned' ? 'selected' : ''}>Pinned</option>
            <option value="Fixed" ${support === 'Fixed' ? 'selected' : ''}>Fixed</option>
            <option value="Free" ${support === 'Free' ? 'selected' : ''}>Free (Cantilever)</option>
        </select>
        <select class="b-axis" onchange="updateVisuals()">
            <option value="Both" ${axis === 'Both' ? 'selected' : ''}>Both Axes</option>
            <option value="X" ${axis === 'X' ? 'selected' : ''}>X-axis (Strong axis)</option>
            <option value="Y" ${axis === 'Y' ? 'selected' : ''}>Y-axis (Weak axis)</option>
        </select>
        <button class="btn-remove" onclick="removeBracePoint('brace-${braceCount}')" title="Remove">✖</button>
    `;
    container.appendChild(div);
    updateVisuals();
}

function removeBracePoint(id) {
    document.getElementById(id).remove();
    updateVisuals();
}

function getSortedPoints() {
    const totalL = parseFloat(document.getElementById('totalLength').value) || 0;
    const baseSupport = document.getElementById('baseSupport').value;
    let points = [{ elev: 0, support: baseSupport, axis: 'Both', type: 'base' }];

    document.querySelectorAll('.brace-row').forEach(row => {
        const elev = parseFloat(row.querySelector('.b-elev').value);
        if (!isNaN(elev) && elev > 0 && elev <= totalL) {
            points.push({
                elev: elev,
                support: row.querySelector('.b-support').value,
                axis: row.querySelector('.b-axis').value,
                type: 'brace'
            });
        }
    });
    points.sort((a, b) => a.elev - b.elev);
    return { points, totalL };
}

function updateVisuals() {
    const canvas = document.getElementById('colCanvas');
    const ctx = canvas.getContext('2d');
    const warning = document.getElementById('canvasWarning');
    const { points, totalL } = getSortedPoints();
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (totalL <= 0) { warning.style.display = 'block'; return; }
    warning.style.display = 'none';

    const padTop = 60, padBot = 70;
    const drawHeight = canvas.height - padTop - padBot;
    const scale = drawHeight / totalL;
    const colXOffset = canvas.width / 2 - 20;

    function project(x, y, z_vert, dz_px = 0) {
        const angle = 30 * Math.PI / 180;
        const sx = colXOffset + (-x * Math.cos(angle) + y * Math.cos(angle));
        const sy = (canvas.height - padBot) - (z_vert * scale) + (x * Math.sin(angle) + y * Math.sin(angle)) + dz_px;
        return { x: sx, y: sy };
    }

    function drawPoly(pts, fill, stroke = '#ffffff') {
        ctx.beginPath();
        pts.forEach((p, i) => {
            const c = project(p[0], p[1], p[2], p[3]||0);
            i===0 ? ctx.moveTo(c.x, c.y) : ctx.lineTo(c.x, c.y);
        });
        ctx.closePath();
        if(fill) { ctx.fillStyle=fill; ctx.fill(); }
        if(stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=1; ctx.stroke(); }
    }

    const drawAxes = () => {
        const o = project(0,0,0), pX = project(50,0,0), pY = project(0,50,0), pZ = project(0,0,totalL+2);
        ctx.lineWidth=1; ctx.strokeStyle='rgba(255,255,255,0.2)';
        ctx.beginPath(); ctx.moveTo(o.x,o.y); ctx.lineTo(pX.x,pX.y); ctx.stroke(); ctx.fillStyle='rgba(255,255,255,0.4)'; ctx.fillText("X",pX.x-10,pX.y+10);
        ctx.beginPath(); ctx.moveTo(o.x,o.y); ctx.lineTo(pY.x,pY.y); ctx.stroke(); ctx.fillText("Y",pY.x+5,pY.y+10);
        ctx.beginPath(); ctx.moveTo(o.x,o.y); ctx.lineTo(pZ.x,pZ.y); ctx.stroke(); ctx.fillText("Z",pZ.x,pZ.y-10);
    };

    drawAxes();

    const d=12, bf=12;
    const drawFace = (x1,y1,x2,y2,col) => drawPoly([[x1,y1,totalL],[x2,y2,totalL],[x2,y2,0],[x1,y1,0]],col,'#1e293b');
    drawFace(-bf,-d,bf,-d,'#475569'); drawFace(0,-d,0,d,'#64748b'); drawFace(-bf,d,bf,d,'#94a3b8');

    const drawProfile = (z) => {
        ctx.strokeStyle='#e2e8f0'; ctx.lineWidth=1.5; ctx.beginPath();
        let p=project(-bf,d,z); ctx.moveTo(p.x,p.y); p=project(bf,d,z); ctx.lineTo(p.x,p.y);
        p=project(-bf,-d,z); ctx.moveTo(p.x,p.y); p=project(bf,-d,z); ctx.lineTo(p.x,p.y);
        p=project(0,-d,z); ctx.moveTo(p.x,p.y); p=project(0,d,z); ctx.lineTo(p.x,p.y); ctx.stroke();
    };
    drawProfile(0); drawProfile(totalL);

    const drawFixed = (z) => {
        drawPoly([[-25,-25,z],[25,-25,z],[25,25,z],[-25,25,z]],'rgba(255,255,255,0.1)');
        drawPoly([[-25,-25,z,4],[25,-25,z,4],[25,25,z,4],[-25,25,z,4]],'rgba(255,255,255,0.2)');
    };
    
    // Connected to Web (x=0) - Restrains the Weak Axis (Y-Axis)
    const drawPinX = (z,s) => drawPoly([[0,0,z],[s*15,8,z],[s*15,-8,z]],'rgba(255,255,255,0.8)');
    // Connected to Flange (y=±12) - Restrains the Strong Axis (X-Axis)
    const drawPinY = (z,s) => drawPoly([[0,s*12,z],[8,s*25,z],[-8,s*25,z]],'rgba(255,255,255,0.8)');
    
    // Rolled attached to Web
    const drawRolledX = (z,s) => {
        drawPoly([[0,8,z],[0,-8,z],[s*10,-8,z],[s*10,8,z]],'rgba(255,255,255,0.2)');
        drawPoly([[s*10,5,z,2],[s*14,5,z,2]],null); drawPoly([[s*10,-5,z,2],[s*14,-5,z,2]],null);
    };
    // Rolled attached to Flanges
    const drawRolledY = (z,s) => {
        drawPoly([[10,s*12,z],[-10,s*12,z],[-10,s*22,z],[10,s*22,z]],'rgba(255,255,255,0.2)');
        drawPoly([[6,s*22,z,2],[6,s*26,z,2]],null); drawPoly([[-6,s*22,z,2],[-6,s*26,z,2]],null);
    };

    let prevElev=0;
    points.forEach((pt,i) => {
        if(pt.support==='Fixed') drawFixed(pt.elev);
        else if(pt.support==='Pinned'){ 
            if(pt.axis==='Both'||pt.axis==='X'){drawPinY(pt.elev,1); drawPinY(pt.elev,-1);} // Bracing X-axis attaches to flanges (Y-offset)
            if(pt.axis==='Both'||pt.axis==='Y'){drawPinX(pt.elev,1); drawPinX(pt.elev,-1);} // Bracing Y-axis attaches to web (X-offset)
        }
        else if(pt.support==='Rolled'){ 
            if(pt.axis==='Both'||pt.axis==='X'){drawRolledY(pt.elev,1); drawRolledY(pt.elev,-1);} 
            if(pt.axis==='Both'||pt.axis==='Y'){drawRolledX(pt.elev,1); drawRolledX(pt.elev,-1);} 
        }
        else if(pt.support==='Free'){ const c=project(0,0,pt.elev); ctx.beginPath(); ctx.arc(c.x,c.y,5,0,Math.PI*2); ctx.fillStyle='#0f172a'; ctx.fill(); ctx.strokeStyle='#fff'; ctx.stroke(); }

        const a=project(0,0,pt.elev); ctx.beginPath(); ctx.setLineDash([4,4]); ctx.moveTo(a.x+25,a.y); ctx.lineTo(a.x+80,a.y); ctx.strokeStyle='rgba(255,255,255,0.3)'; ctx.stroke(); ctx.setLineDash([]);
        ctx.font="12px 'Inter'"; ctx.textAlign="left"; ctx.textBaseline="middle";
        const t = `@ ${pt.elev.toFixed(1)} ft`; ctx.lineWidth=3; ctx.strokeStyle='#0f172a'; ctx.strokeText(t,a.x+85,a.y); ctx.fillStyle='#38bdf8'; ctx.fillText(t,a.x+85,a.y);

        if(i>0){
            const sL=pt.elev-prevElev, mA=project(0,0,prevElev+sL/2);
            ctx.beginPath(); ctx.setLineDash([2,4]); ctx.moveTo(mA.x-25,mA.y); ctx.lineTo(mA.x-70,mA.y); ctx.strokeStyle='rgba(255,255,255,0.2)'; ctx.stroke(); ctx.setLineDash([]);
            const Ltext = `L = ${sL.toFixed(1)} ft`;
            ctx.lineWidth=3; ctx.strokeStyle='#0f172a'; ctx.textAlign="right"; ctx.strokeText(Ltext,mA.x-75,mA.y); ctx.fillStyle='#cbd5e1'; ctx.fillText(Ltext,mA.x-75,mA.y);
            ctx.textAlign="left";
        }
        prevElev=pt.elev;
    });

    if(prevElev<totalL){
        const sL=totalL-prevElev, mA=project(0,0,prevElev+sL/2);
        ctx.beginPath(); ctx.setLineDash([2,4]); ctx.moveTo(mA.x-25,mA.y); ctx.lineTo(mA.x-70,mA.y); ctx.strokeStyle='rgba(255,255,255,0.2)'; ctx.stroke(); ctx.setLineDash([]);
        const Ltext = `L = ${sL.toFixed(1)} ft`;
        ctx.lineWidth=3; ctx.strokeStyle='#0f172a'; ctx.textAlign="right"; ctx.strokeText(Ltext,mA.x-75,mA.y); ctx.fillStyle='#cbd5e1'; ctx.fillText(Ltext,mA.x-75,mA.y);
    }
}

// --- ANALYSIS MATH ---
function getKFactor(bot, top) {
    if(bot==='Fixed'&&top==='Fixed') return 0.65;
    if((bot==='Fixed'&&top==='Pinned')||(bot==='Pinned'&&top==='Fixed')) return 0.80;
    if((bot==='Fixed'&&top==='Rolled')||(bot==='Rolled'&&top==='Fixed')) return 1.20;
    if(bot==='Fixed'&&top==='Free') return 2.10;
    if(bot==='Pinned'&&top==='Pinned') return 1.00;
    if(bot==='Pinned'&&top==='Free') return 2.00;
    return 1.0; 
}

function getAxisKLDetails(targetAxis, totalL, points, radius) {
    const axisPts = points.filter(p => p.axis === 'Both' || p.axis === targetAxis || p.type === 'base');
    let maxKL_in = 0; let prevE = 0; let prevS = axisPts[0].support;
    let segmentsHTML = '';

    for (let i = 1; i < axisPts.length; i++) {
        const pt = axisPts[i];
        const sL_ft = pt.elev - prevE;
        const K = getKFactor(prevS, pt.support);
        const KL = K * sL_ft * 12;
        if (KL > maxKL_in) maxKL_in = KL;
        const klr = radius ? (KL / radius).toFixed(2) : '--';
        
        segmentsHTML += `<tr><td>${i}</td><td>${sL_ft.toFixed(2)}</td><td>${targetAxis}</td><td>${K.toFixed(2)}</td><td>${klr}</td></tr>`;
        prevE = pt.elev; prevS = pt.support;
    }
    if (prevE < totalL) {
        const sL_ft = totalL - prevE;
        const K = getKFactor(prevS, 'Free');
        const KL = K * sL_ft * 12;
        if (KL > maxKL_in) maxKL_in = KL;
        const klr = radius ? (KL / radius).toFixed(2) : '--';
        segmentsHTML += `<tr><td>Top (Free)</td><td>${sL_ft.toFixed(2)}</td><td>${targetAxis}</td><td>${K.toFixed(2)}</td><td>${klr}</td></tr>`;
    }
    return { maxKL_in, segmentsHTML };
}

function analyzeCapacity() {
    const reportContent = document.getElementById('reportContent');
    const resultsPanel = document.getElementById('resultsPanel');
    const warningBox = document.getElementById('slendernessWarning');
    const printBtn = document.getElementById('printBtn');
    
    if(!currentSelectedShape) { alert("Please select a specific shape first."); return; }
    const fyStr = document.getElementById('steelGrade').value;
    if(!fyStr) { alert("Please select a steel grade."); return; }
    
    const fy = parseFloat(fyStr);
    const fyName = document.getElementById('steelGrade').options[document.getElementById('steelGrade').selectedIndex].text.split('-')[0].trim();
    const E = 29000;
    const sec = sectionsData.find(s => s.name === currentSelectedShape);

    const { points, totalL } = getSortedPoints();
    if (totalL <= 0) { alert("Total Length must be > 0"); return; }

    const detX = getAxisKLDetails('X', totalL, points, sec.rx);
    const detY = getAxisKLDetails('Y', totalL, points, sec.ry);

    const KLr_X = detX.maxKL_in / sec.rx;
    const KLr_Y = detY.maxKL_in / sec.ry;
    const KL_r_gov = Math.max(KLr_X, KLr_Y);
    const governingAxis = KLr_X > KLr_Y ? 'X-Axis' : 'Y-Axis';

    let segmentTableRows = detX.segmentsHTML + detY.segmentsHTML;

    const lamRF = 0.56 * Math.sqrt(E / fy);
    const lamRW = 1.49 * Math.sqrt(E / fy);

    let statusText = "Non-Slender";
    let statusColor = "#22c55e"; // Green
    
    if (sec.lamF > lamRF || sec.lamW > lamRW || KL_r_gov > 200) {
        statusText = "SLENDER / INVALID";
        statusColor = "#ef4444"; // Red
        warningBox.style.display = 'block';
        printBtn.style.display = 'none';
        reportContent.innerHTML = ''; 
        return;
    } else {
        warningBox.style.display = 'none';
    }

    const Fe = (Math.pow(Math.PI, 2) * E) / Math.pow(KL_r_gov, 2);
    let Fcr = (KL_r_gov <= 4.71 * Math.sqrt(E / fy)) ? Math.pow(0.658, fy / Fe) * fy : 0.877 * Fe;
    
    const Pn = Fcr * sec.Ag;
    const phiPn = 0.90 * Pn;
    const Pn_omega = Pn / 1.67;

    const today = new Date();

    const reportHTML = `
        <div class="report-header">
            <h3>AXIAL COMPRESSION REPORT</h3>
            <div class="report-date">Date: ${today.toLocaleDateString()} ${today.toLocaleTimeString()}</div>
        </div>
        <div class="report-grid">
            <div>
                <h4 class="table-title">1. Material & Section Properties</h4>
                <table class="report-table">
                    <tr><th>Shape Name</th><td>${currentSelectedShape}</td></tr>
                    <tr><th>Material Grade</th><td>${fyName} (Fy = ${fy} ksi)</td></tr>
                    <tr><th>Modulus of Elasticity (E)</th><td>29,000 ksi</td></tr>
                    <tr><th>Gross Area (Ag)</th><td>${sec.Ag.toFixed(2)} in²</td></tr>
                    <tr><th>Radius of Gyration (rx)</th><td>${sec.rx.toFixed(2)} in</td></tr>
                    <tr><th>Radius of Gyration (ry)</th><td>${sec.ry.toFixed(2)} in</td></tr>
                    <tr><th>Flange Slenderness (λf)</th><td>${sec.lamF}</td></tr>
                    <tr><th>Web Slenderness (λw)</th><td>${sec.lamW}</td></tr>
                    <tr><th>Compactness Check</th><td style="color: ${statusColor}; font-weight: bold;">${statusText}</td></tr>
                </table>
            </div>
            <div>
                <h4 class="table-title">2. Unbraced Segments Evaluation</h4>
                <table class="report-table multi-col">
                    <tr><th>Seg.</th><th>L (ft)</th><th>Axis</th><th>K</th><th>KL/r</th></tr>
                    ${segmentTableRows}
                    <tr><th colspan="4" style="text-align: right; padding-right: 1rem;">Gov. KL/r (${governingAxis})</th><td style="font-weight: 600; color: #60a5fa;">${KL_r_gov.toFixed(2)}</td></tr>
                </table>
            </div>
            <div>
                <h4 class="table-title">3. Stress & Capacity Output</h4>
                <table class="report-table">
                    <tr><th>Euler Buckling Stress (Fe)</th><td>${Fe.toFixed(2)} ksi</td></tr>
                    <tr><th>Critical Stress (Fcr)</th><td>${Fcr.toFixed(2)} ksi</td></tr>
                    <tr><th>Nominal Axial Strength (Pn)</th><td>${Pn.toFixed(1)} kips</td></tr>
                </table>
            </div>
            <div>
                <h4 class="table-title">4. Design Capacities</h4>
                <table class="report-table capacity-table">
                    <tr><th>LRFD Method (φPn)</th><th>ASD Method (Pn/Ω)</th></tr>
                    <tr>
                        <td class="capacity-val">${phiPn.toFixed(1)} kips</td>
                        <td class="capacity-val">${Pn_omega.toFixed(1)} kips</td>
                    </tr>
                </table>
            </div>
        </div>
    `;

    reportContent.innerHTML = reportHTML;
    resultsPanel.style.display = 'block';
    printBtn.style.display = 'inline-block';
}

function printNativePDF() {
    const originalTitle = document.title;
    const dateString = new Date().toISOString().split('T')[0];
    document.title = `Axial_Compression_${currentSelectedShape}_${dateString}`;
    window.print();
    document.title = originalTitle;
}
