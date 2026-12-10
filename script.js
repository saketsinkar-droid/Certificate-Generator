const searchInput = document.getElementById('student-search');
const suggestionsBox = document.getElementById('suggestions');
const searchMessage = document.getElementById('search-message');
const selectedPanel = document.getElementById('selected-panel');
const selectedNameText = document.getElementById('selected-name');
const changeNameButton = document.getElementById('change-name');
const canvas = document.getElementById('certificate');
const ctx = canvas.getContext('2d');
const emptyOverlay = document.getElementById('empty-overlay');
const downloadButton = document.getElementById('download-button');
const downloadMessage = document.getElementById('download-message');

let students = [];
let selectedName = '';
let backgroundReady = false;
const background = new Image();
background.src = 'assets/certificate-background.webp';

async function loadAssets() {
  try {
    const [namesResponse] = await Promise.all([fetch('students.json'), document.fonts.load('72px "Lobster Two"')]);
    if (!namesResponse.ok) throw new Error('Could not load the student list.');
    students = await namesResponse.json();
    if (!Array.isArray(students) || students.length === 0) throw new Error('The student list is empty.');
    searchMessage.textContent = `${students.length} names are available. Start typing to find yours.`;
  } catch (error) {
    searchMessage.textContent = 'Could not load the student list. Please refresh or contact the organisers.';
    console.error(error);
  }
}

background.onload = () => {
  backgroundReady = true;
  if (selectedName) drawCertificate(selectedName);
};
background.onerror = () => {
  searchMessage.textContent = 'The certificate background could not be loaded. Please contact the organisers.';
};

function drawCertificate(name) {
  if (!backgroundReady) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

  // Name placement: centred on the blank name line in the supplied original artwork.
  const maxWidth = 760;
  let fontSize = 80;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#8B4A0B';
  ctx.shadowColor = 'transparent';
  do {
    ctx.font = `${fontSize}px "Lobster Two", cursive`;
    if (ctx.measureText(name).width <= maxWidth) break;
    fontSize -= 2;
  } while (fontSize > 36);
  ctx.fillText(name, 745.5, 625, maxWidth);
}

function chooseName(name) {
  selectedName = name;
  searchInput.value = name;
  selectedNameText.textContent = name;
  selectedPanel.hidden = false;
  suggestionsBox.hidden = true;
  searchMessage.textContent = 'Name verified against the participant list.';
  emptyOverlay.hidden = true;
  downloadButton.disabled = false;
  downloadMessage.textContent = '';
  drawCertificate(name);
}

function showSuggestions(matches) {
  suggestionsBox.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement('div');
    empty.className = 'suggestion';
    empty.textContent = 'No matching name found. Check the spelling or contact the organisers.';
    suggestionsBox.appendChild(empty);
  } else {
    matches.forEach(name => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'suggestion';
      button.setAttribute('role', 'option');
      button.textContent = name;
      button.addEventListener('click', () => chooseName(name));
      suggestionsBox.appendChild(button);
    });
  }
  suggestionsBox.hidden = false;
}

searchInput.addEventListener('input', () => {
  selectedName = '';
  selectedPanel.hidden = true;
  downloadButton.disabled = true;
  emptyOverlay.hidden = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (backgroundReady) ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
  const query = searchInput.value.trim().toLocaleLowerCase();
  if (!query) {
    suggestionsBox.hidden = true;
    searchMessage.textContent = `${students.length} names are available. Start typing to find yours.`;
    return;
  }
  const matches = students.filter(name => name.toLocaleLowerCase().includes(query)).slice(0, 12);
  showSuggestions(matches);
  searchMessage.textContent = matches.length ? `${matches.length} matching suggestion${matches.length === 1 ? '' : 's'} shown (up to 12).` : 'No matching name found.';
});

changeNameButton.addEventListener('click', () => {
  selectedName = '';
  selectedPanel.hidden = true;
  downloadButton.disabled = true;
  searchInput.focus();
  searchInput.select();
});

document.addEventListener('click', event => {
  if (!event.target.closest('.search-wrap')) suggestionsBox.hidden = true;
});

 downloadButton.addEventListener('click', () => {
  if (!selectedName || !backgroundReady) return;
  const safeName = selectedName.normalize('NFKD').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
  const link = document.createElement('a');
  link.download = `RC-Plane-Competition-2026-${safeName || 'certificate'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  downloadMessage.textContent = 'Your certificate download has started.';
});

loadAssets();
