document.addEventListener("DOMContentLoaded", () => {
    
    // Helper function to calculate Suggested Rod Diameter (Rounded up to nearest 1/8")
    const getSuggestedDiameter = (exactDecimal) => {
        const rounded = Math.ceil(exactDecimal / 0.125) * 0.125;
        const whole = Math.floor(rounded);
        const frac = Math.round((rounded - whole) * 8); // eighths
        
        let fracStr = "";
        if (frac === 0) return whole + '"';
        if (frac === 2) fracStr = "1/4";
        else if (frac === 4) fracStr = "1/2";
        else if (frac === 6) fracStr = "3/4";
        else fracStr = frac + "/8";
        
        if (whole === 0) return fracStr + '"';
        return whole + " " + fracStr + '"';
    };

    /* =========================================
       CALCULATION LOGIC & REPORT GENERATION
       ========================================= */
    const calculateBtn = document.getElementById("calculateBtn");
    const printBtn = document.getElementById("printBtn");
    
    printBtn.addEventListener("click", () => {
        window.print();
    });

    calculateBtn.addEventListener("click", () => {
        const method = document.getElementById("designMethod").value;
        const steelGradeSelect = document.getElementById("steelGrade");
        const Fu = parseFloat(steelGradeSelect.value);
        const gradeText = steelGradeSelect.options[steelGradeSelect.selectedIndex].text;
        
        const DL = parseFloat(document.getElementById("deadLoad").value);
        const LL = parseFloat(document.getElementById("liveLoad").value);
        
        const resultsPanel = document.getElementById("resultsPanel");
        const outputDiv = document.getElementById("output");

        if (isNaN(DL) || DL < 0 || isNaN(LL) || LL < 0) {
            alert("Please enter valid positive numbers for Dead Load and Live Load.");
            return;
        }

        // Phase 2: Solving Design Load & Diameter
        let loadDemand = 0;
        let A_req = 0;
        let d_req = 0;
        let loadEquation = "";
        let areaEquation = "";
        let loadLabel = "";

        if (method === "LRFD") {
            const Pu1 = 1.4 * DL;
            const Pu2 = 1.2 * DL + 1.6 * LL;
            loadDemand = Math.max(Pu1, Pu2);
            loadLabel = "T<sub>u</sub>";
            
            // Tu = (0.75)^2 * Ab * Fu  ==>  Ab = Tu / (0.5625 * Fu)
            A_req = loadDemand / (Math.pow(0.75, 2) * Fu);
            
            loadEquation = `
                P<sub>u1</sub> = 1.4(${DL}) = ${Pu1.toFixed(2)} kips<br>
                P<sub>u2</sub> = 1.2(${DL}) + 1.6(${LL}) = ${Pu2.toFixed(2)} kips<br>
                T<sub>u</sub> = max(P<sub>u1</sub>, P<sub>u2</sub>) = <b>${loadDemand.toFixed(2)} kips</b>
            `;
            areaEquation = `A<sub>req</sub> = T<sub>u</sub> / (0.75&sup2; F<sub>u</sub>) = ${loadDemand.toFixed(2)} / (0.5625 &times; ${Fu})`;
        } else if (method === "ASD") {
            loadDemand = DL + LL;
            loadLabel = "T<sub>a</sub>";
            
            // Ta = (0.75 * Ab * Fu) / 1.67 ==> Ab = (Ta * 1.67) / (0.75 * Fu)
            A_req = (loadDemand * 1.67) / (0.75 * Fu);
            
            loadEquation = `
                T<sub>a</sub> = DL + LL<br>
                T<sub>a</sub> = ${DL} + ${LL} = <b>${loadDemand.toFixed(2)} kips</b>
            `;
            areaEquation = `A<sub>req</sub> = (T<sub>a</sub> &times; 1.67) / (0.75 &times; F<sub>u</sub>) = (${loadDemand.toFixed(2)} &times; 1.67) / (0.75 &times; ${Fu})`;
        }

        // d = sqrt(4 * A / pi)
        d_req = Math.sqrt((4 * A_req) / Math.PI);
        const suggestedD = getSuggestedDiameter(d_req);
        
        const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

        // Phase 3: Slim 500px Report Layout
        let reportHTML = `
            <div id="reportContent">
                <div class="report-header">
                    <h3>TENSION ROD DESIGN REPORT</h3>
                    <div class="report-date">${dateStr}</div>
                </div>
                
                <div class="report-grid">
                    <div>
                        <h4 class="table-title">Inputs</h4>
                        <table class="report-table">
                            <tr><th>Method:</th><td>${method}</td></tr>
                            <tr><th>Grade:</th><td>${gradeText.split(' - ')[0]}</td></tr>
                            <tr><th>F<sub>u</sub>:</th><td>${Fu} ksi</td></tr>
                            <tr><th>Dead Load:</th><td>${DL} kips</td></tr>
                            <tr><th>Live Load:</th><td>${LL} kips</td></tr>
                        </table>
                    </div>

                    <div>
                        <h4 class="table-title">Calculations</h4>
                        <table class="report-table">
                            <tr>
                                <td colspan="2" class="eq-cell">
                                    Governing Load:</u><br>
                                    ${loadEquation}<br><br>
                                    Required Area:</u><br>
                                    ${areaEquation} = ${A_req.toFixed(4)} in&sup2;<br><br>
                                    Required Diam (d<sub>req</sub>):</u><br>
                                    &radic;(4 A<sub>req</sub> / &pi;) = <b>${d_req.toFixed(3)} in</b>
                                </td>
                            </tr>
                        </table>
                    </div>
                </div>

                <div style="margin-top: 15px;">
                    <h4 class="table-title" style="text-align: center;">Required Diameter</h4>
                    <table class="report-table capacity-table">
                        <tr>
                            <th>Load Demand (${loadLabel})</th>
                            <th>Exact Req. d</th>
                            <th>Suggested d</th>
                        </tr>
                        <tr>
                            <td class="capacity-val">${loadDemand.toFixed(1)} kips</td>
                            <td class="capacity-val exact-cap">${d_req.toFixed(3)} in</td>
                            <td class="capacity-val final-cap">${suggestedD} </td>
                        </tr>
                    </table>
                </div>
            </div>
        `;

        outputDiv.innerHTML = reportHTML;
        resultsPanel.style.display = "block";
        printBtn.style.display = "block";
    });
});
