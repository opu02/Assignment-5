function handleCallButtons() {
  const callBtns = document.getElementsByClassName('call-btn');
  const coinElement = document.getElementById('coin-Count');
  const callHistory = document.getElementById('callHistory');
  const clearBtn = document.getElementById('clearHistoryBtn');
  let coins = parseInt(coinElement.innerText);

  for (const btn of callBtns) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();

      const serviceName = btn.getAttribute('data-name');
      const serviceNumber = btn.getAttribute('data-number');

      if (coins < 20) {
        alert("Not enough coins to make a call!");
        return;
      }

      coins = coins - 20;
      coinElement.innerText = coins;

      alert(`Calling ${serviceName} at ${serviceNumber}...`);

      const timeString = new Date().toLocaleTimeString();

      const entry = document.createElement('div');
      entry.className = "flex justify-between items-center border-b border-gray-300 py-1 text-sm";
      entry.innerHTML = `
        <div>
          <span class="font-medium">${serviceName}</span>
          <span class="text-gray-500 ml-1">(${timeString})</span>
        </div>
        <span class="text-gray-600 text-sm">${serviceNumber}</span>
      `;
      callHistory.append(entry);
    });
  }

  clearBtn.addEventListener('click', function () {
    callHistory.innerHTML = '';
  });
}

handleCallButtons();
