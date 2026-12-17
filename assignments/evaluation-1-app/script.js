document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const contact = document.getElementById('contactNumber').value.trim();
  const destination = document.getElementById('destination').value;
  const packageType = document.getElementById('packageType').value;
  const travellers = parseInt(document.getElementById('travellers').value, 10);

  document.querySelectorAll('.error').forEach((el) => (el.textContent = ''));

  let valid = true;
  if (!/^[A-Za-z\s]{2,}$/.test(name)) {
    document.getElementById('nameError').textContent = 'Enter a valid customer name (letters only).';
    valid = false;
  }
  if (!/^\d{10}$/.test(contact)) {
    document.getElementById('contactError').textContent = 'Enter a valid 10-digit contact number.';
    valid = false;
  }
  if (!destination) {
    document.getElementById('destError').textContent = 'Please select a destination.';
    valid = false;
  }
  if (!packageType) {
    document.getElementById('pkgError').textContent = 'Please select a package type.';
    valid = false;
  }
  if (isNaN(travellers) || travellers < 1) {
    document.getElementById('travellerError').textContent = 'Number of travellers must be at least 1.';
    valid = false;
  }

  if (!valid) return;

  const ratePerPerson = packageType === 'Standard' ? 8000 : 5000;
  const finalCost = ratePerPerson * travellers;

  const summaryBox = document.getElementById('summaryBox');
  summaryBox.classList.remove('hidden');
  summaryBox.innerHTML = `
    <h3>Booking Confirmation</h3>
    <p><strong>Customer Name:</strong> ${name}</p>
    <p><strong>Contact Number:</strong> ${contact}</p>
    <p><strong>Destination:</strong> ${destination}</p>
    <p><strong>Package Type:</strong> ${packageType} (₹${ratePerPerson.toLocaleString('en-IN')} / person)</p>
    <p><strong>Number of Travellers:</strong> ${travellers}</p>
    <p><strong>Final Cost:</strong> ₹${finalCost.toLocaleString('en-IN')}</p>
  `;
});
