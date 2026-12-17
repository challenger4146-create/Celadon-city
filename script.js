async function searchLogs() {
    const response = await fetch("Celedon_City_Gov_logs.log");
    const logs = await response.text();

    // Search the logs without displaying them
    const results = logs
        .split("\n")
        .filter(line => line.includes("gamecorner"));

    console.log("Matching entries:", results);
}
