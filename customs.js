/**
 * Custom function to calculate tax
 * Ensures mathematical addition rather than string concatenation
 */
function calculateTotalTax(passengers, crew) {
    const totalPeople = passengers + crew;
    return totalPeople * 50;
}

function initiateScan() {
    // --- 1. Captain's Name (Edge Case 1) ---
    let name = prompt("Enter Captain's name:");

    if (name === null) {
        alert("Security Breach: Scan aborted!");
        return; // Stop program
    } 
    
    if (name.trim() === "") {
        alert("Name cannot be blank.");
        return; // Stop program
    }

    // --- 2. Passengers & Crew (Edge Case 2 & 3) ---
    // We use Number() to convert the string input to a math-ready value
    let passengerInput = prompt("Enter number of passengers:");
    let passengers = Number(passengerInput);

    let crewInput = prompt("Enter number of crew members:");
    let crew = Number(crewInput);

    // Check for "Fractional Lifeforms" (Decimals)
    if (!Number.isInteger(passengers) || !Number.isInteger(crew)) {
        alert("Error: Bio-scan detects fractional lifeforms. Quarantine initiated.");
        return;
    }

    // --- 3. Security Code (Edge Case 4) ---
    let securityCode = prompt("Enter daily security clearance code:");

    if (securityCode !== "SIRIUS") {
        alert("Access Denied: Invalid Code.");
        return;
    }

    // --- 4. Final Calculation & Output ---
    // The calculateTotalTax function handles the math
    let totalTax = calculateTotalTax(passengers, crew);

    alert("Identification Verified: Captain " + name + 
          "\nTotal Entry Tax: " + totalTax + " Galactic Credits.");
}