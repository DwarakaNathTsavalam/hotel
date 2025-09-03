function openWhatsApp(e){
  e.preventDefault();
  const phone = "919999999999"; // <- replace with your WhatsApp number
  const checkIn = document.getElementById('in').value;
  const checkOut = document.getElementById('out').value;
  const guests = document.getElementById('guests').value;
  const room = document.getElementById('room').value;
  const msg = encodeURIComponent(`Hello! I’d like to book:\nRoom: ${room}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}`);
  window.open(`https://wa.me/${phone}?text=${msg}`,'_blank');
  return false;
}
document.getElementById('year').textContent = new Date().getFullYear();
