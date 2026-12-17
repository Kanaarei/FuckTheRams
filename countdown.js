(() => {
  // Countdown ends at: Dec 25, 2026 5:00 PM PST
  const targetUtcMs = Date.UTC(2026, 11, 26, 1, 0, 0); // months are 0-based; 5 PM PST = 01:00 UTC next day

  const elDays = document.getElementById("days");
  const elHours = document.getElementById("hours");
  const elMinutes = document.getElementById("minutes");
  const elSeconds = document.getElementById("seconds");
  const elStatus = document.getElementById("status");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function setValues(d, h, m, s) {
    elDays.textContent = String(d);
    elHours.textContent = pad(h);
    elMinutes.textContent = pad(m);
    elSeconds.textContent = pad(s);
  }

  function tick() {
    const now = Date.now();
    const diff = targetUtcMs - now;

    if (diff <= 0) {
      setValues(0, 0, 0, 0);
      elStatus.textContent = "Countdown to Seahawks vs. Rams - December 25th, 2026";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setValues(days, hours, minutes, seconds);
    elStatus.textContent = "Countdown to Seahawks vs. Rams - December 25th, 2026";
  }

  tick();
  setInterval(tick, 250);
})();
