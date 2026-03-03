async function loadPhones() {
  const manufacturerSelect = document.getElementById('manufacturer');
  const modelSelect = document.getElementById('model');

  try {
    const res = await fetch('/api/phones');
    const data = await res.json();

    Object.keys(data).forEach((maker) => {
      const opt = document.createElement('option');
      opt.value = maker;
      opt.textContent = maker.charAt(0).toUpperCase() + maker.slice(1);
      manufacturerSelect.appendChild(opt);
    });

    manufacturerSelect.addEventListener('change', () => {
      const maker = manufacturerSelect.value;
      modelSelect.innerHTML = '<option value="">Select model</option>';
      if (!maker || !data[maker]) return;
      data[maker].forEach((phone) => {
        const opt = document.createElement('option');
        opt.value = phone.id;
        opt.textContent = phone.name;
        modelSelect.appendChild(opt);
      });
    });
  } catch (err) {
    console.error('Error loading phones', err);
    alert('Failed to load phone list.');
  }
}

document.getElementById('phone-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const manufacturer = document.getElementById('manufacturer').value;
  const model = document.getElementById('model').value;
  if (!manufacturer || !model) return;

  const params = new URLSearchParams({ manufacturer, model });
  window.location.href = `/editor?${params.toString()}`;
});

loadPhones();

