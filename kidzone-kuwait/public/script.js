const form = document.getElementById('bookingForm');
const responseMessage = document.getElementById('responseMessage');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch('/api/book', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    if (res.ok) {
      responseMessage.textContent = 'Booking successful! Check your email.';
      form.reset();
    } else {
      responseMessage.textContent = 'Error: ' + data.error;
    }
  } catch (err) {
    responseMessage.textContent = 'Error submitting form.';
  }
});