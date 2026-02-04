function calculateEnergy() {
  const watts = document.getElementById("watts").value;
  const hours = document.getElementById("hours").value;
  const energy = watts * hours;

  document.getElementById("energyResult").innerText =
    `Energy Used: ${energy} Wh`;
}

async function checkWastage() {
  const res = {
    solar: 12000,
    wind: 8000,
    wasted: 6000
  };

  document.getElementById("wastageResult").innerText =
    JSON.stringify(res, null, 2);
}
