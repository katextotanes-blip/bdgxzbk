document.addEventListener("DOMContentLoaded", () => {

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
        const d = parseFloat(document.getElementById("rodDiameter").value);

        const resultsPanel = document.getElementById("resultsPanel");
        const outputDiv = document.getElementById("output");

        if (isNaN(d) || d <= 0) {
            alert("Please enter a valid positive number for Diameter.");
            return;
        }

        // Phase 2: Solving
        const Ab = 0.25 * Math.PI * Math.pow(d, 2);

        // Nominal Capacity
        const Tn = 0.75 * Ab * Fu;
        let finalCapacity = 0;
        let finalLabel = "";
        let equationHTML = "";

        if (method === "LRFD") {
            finalCapacity = 0.75 * Tn;
            finalLabel = "LRFD (T<sub>u</sub>)";
            equationHTML = `
                T<sub>n</sub> = 0.75 A<sub>b</sub> F<sub>u</sub><br>
                T<sub>u</sub> = &phi;T<sub>n</sub> = 0.75 (0.75 A<sub>b</sub> F<sub>u</sub>)<br>
                T<sub>u</sub> = (0.75)&sup2; &times; ${Ab.toFixed(3)} &times; ${Fu}
            `;
        } else if (method === "ASD") {
            finalCapacity = Tn / 1.67;
            finalLabel = "ASD (T<sub>a</sub>)";
            equationHTML = `
                T<sub>n</sub> = 0.75 A<sub>b</sub> F<sub>u</sub><br>
                T<sub>a</sub> = T<sub>n</sub> / &Omega; = (0.75 A<sub>b</sub> F<sub>u</sub>) / 1.67<br>
                T<sub>a</sub> = (0.75 &times; ${Ab.toFixed(3)} &times; ${Fu}) / 1.67
            `;
        }

        const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

        // Phase 3: Injected HTML structure mapping seamlessly to both Screen and Print CSS
        let reportHTML = `
            <div id="reportContent">
                <div class="report-header">
                    <h3>TENSION ROD REPORT</h3>
                    <div class="report-date">${dateStr}</div>
                </div>
                
                <div class="report-grid">
                    <div>
                        <h4 class="table-title">Inputs</h4>
                        <table class="report-table">
                            <tr><th>Method:</th><td>${method}</td></tr>
                            <tr><th>Grade:</th><td>${gradeText.split(' - ')[0]}</td></tr>
                            <tr><th>F<sub>u</sub>:</th><td>${Fu} ksi</td></tr>
                            <tr><th>Diameter:</th><td>${d} in</td></tr>
                        </table>
                    </div>

                    <div>
                        <h4 class="table-title">Properties & Eq.</h4>
                        <table class="report-table">
                            <tr><th>A<sub>b</sub>:</th><td>${Ab.toFixed(4)} in&sup2;</td></tr>
                            <tr>
                                <td colspan="2" class="eq-cell">
                                    ${equationHTML}
                                </td>
                            </tr>
                        </table>
                    </div>
                </div>

                <div style="margin-top: 15px;">
                    <h4 class="table-title" style="text-align: center;">Capacity</h4>
                    <table class="report-table capacity-table">
                        <tr>
                            <th>Nominal Capacity (T<sub>n</sub>)</th>
                            <th>${finalLabel}</th>
                        </tr>
                        <tr>
                            <td class="capacity-val">${Tn.toFixed(1)} kips</td>
                            <td class="capacity-val final-cap">${finalCapacity.toFixed(1)} kips</td>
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