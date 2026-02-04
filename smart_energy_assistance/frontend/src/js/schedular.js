function schedule() {
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  if (!start || !end) {
    alert("Select time");
    return;
  }

  document.getElementById("scheduleResult").innerText =
    "✅ Slot requested. AI checking conflicts...";
}
