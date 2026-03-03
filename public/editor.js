const phoneScreen = document.getElementById('phone-screen');
const phoneShell = document.getElementById('phone-shell');
const phoneLabel = document.getElementById('phone-label');
const homeBtn = document.getElementById('home-btn');
const undoBtn = document.getElementById('undo-btn');
const saveBtn = document.getElementById('save-btn');

// Read selected manufacturer/model from the URL
const query = new URLSearchParams(window.location.search);
const selectedManufacturer = query.get('manufacturer');
const selectedModelId = query.get('model');

if (selectedManufacturer && phoneShell) {
  phoneShell.classList.add(`phone-${selectedManufacturer}`);
}

// Load phone metadata to show a specific label for the chosen phone
if (selectedManufacturer && selectedModelId && phoneLabel) {
  fetch('/api/phones')
    .then((res) => res.json())
    .then((data) => {
      const models = data[selectedManufacturer] || [];
      const match = models.find((m) => m.id === selectedModelId);
      if (match) {
        phoneLabel.textContent = match.displayName || match.name;
        document.title = `${match.displayName || match.name} - Editor`;
      }
    })
    .catch(() => {
      // leave default label on error
    });
}

if (homeBtn) {
  homeBtn.addEventListener('click', () => {
    window.location.href = '/';
  });
}

const shapeHistory = [];

let draggedShapeType = null;
let selectedShape = null;

document.querySelectorAll('.shape').forEach((shape) => {
  shape.addEventListener('dragstart', (e) => {
    draggedShapeType = e.target.dataset.shape;
    e.dataTransfer.effectAllowed = 'copy';
  });
});

phoneScreen.addEventListener('dragover', (e) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
});

phoneScreen.addEventListener('drop', (e) => {
  e.preventDefault();
  if (!draggedShapeType) return;

  const rect = phoneScreen.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  addShapeToScreen(draggedShapeType, x, y);
  draggedShapeType = null;
});

function addShapeToScreen(type, x, y) {
  const el = document.createElement('div');
  el.classList.add('placed-shape');

  if (type === 'rect') el.classList.add('placed-rect');
  else if (type === 'circle') el.classList.add('placed-circle');
  else if (type === 'pill') el.classList.add('placed-pill');

  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  el.addEventListener('mousedown', () => selectShape(el));

  makeDraggable(el);
  phoneScreen.appendChild(el);
  selectShape(el);
  shapeHistory.push(el);
}

function selectShape(el) {
  if (selectedShape) selectedShape.classList.remove('selected');
  selectedShape = el;
  selectedShape.classList.add('selected');
}

if (undoBtn) {
  undoBtn.addEventListener('click', () => {
    const last = shapeHistory.pop();
    if (last && last.parentElement === phoneScreen) {
      if (selectedShape === last) {
        selectedShape = null;
      }
      phoneScreen.removeChild(last);
    }
  });
}

function makeDraggable(el) {
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;

  el.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = phoneScreen.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    const style = window.getComputedStyle(el);
    origX = parseFloat(style.left);
    origY = parseFloat(style.top);
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    el.style.left = `${origX + dx}px`;
    el.style.top = `${origY + dy}px`;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });
}

if (saveBtn && window.html2canvas) {
  saveBtn.addEventListener('click', () => {
    if (!phoneShell) return;
    html2canvas(phoneShell, { backgroundColor: '#020617' }).then((canvas) => {
      const link = document.createElement('a');
      const ts = Date.now();
      link.download = `phone-layout-${ts}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  });
}

