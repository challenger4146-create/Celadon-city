fetch("Celedon_City_Gov_logs.log")
  .then(response => {
    if (!response.ok) {
      throw new Error("Log file not found");
    }
    return response.text();
  })
  .then(logs => {
    window.internalRecords = logs;
    console.log("Records loaded");
  })
  .catch(error => console.error(error));
