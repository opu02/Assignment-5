const copyCountEl = document.getElementById('copy-count');
let copyCount = parseInt(copyCountEl.innerText) || 0;

function copyNumber(number) {
  navigator.clipboard.writeText(number).then(() => {
    alert(`Number ${number} is copied!`);
    copyCount++;
    copyCountEl.innerText = copyCount;
  });
}

document.querySelectorAll('.card .btn').forEach(button => {
  button.addEventListener('click', function() {
    const numberEl = button.closest('.card').querySelector('h1:nth-of-type(2)');
    if (numberEl) copyNumber(numberEl.innerText);
  });
});

document.getElementById('navbarCopyBtn').addEventListener('click', function() {
  const defaultNumberEl = document.querySelector('.card h1:nth-of-type(2)');
  if (defaultNumberEl) copyNumber(defaultNumberEl.innerText);
});
