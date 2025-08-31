// contact.js

const form = document.getElementById('form');

form.addEventListener('Send Message', function(e) {
  e.preventDefault(); // تمنع إعادة تحميل الصفحة

  // جلب القيم
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // التحقق من الحقول
  if (!name || !email || !message) {
    alert('Please fill in all fields before sending your message.');
    return;
  }

  // رسالة تأكيد
  alert('Thank you, ${name}! Your message has been sent successfully.');

  // إعادة تهيئة الفورم
  form.reset();
});
