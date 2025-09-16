;// Small interactive helpers for portfolio
document.getElementById('year').textContent = (new Date()).getFullYear();

// Animate progress bars (reads data-value on .progress)
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.progress').forEach(el => {
    const val = parseInt(el.getAttribute('data-value') || '0', 10);
    const capped = Math.max(0, Math.min(100, val));
    el.style.setProperty('--target', capped + '%');
    // Fill the pseudo by modifying ::after width
    setTimeout(() => {
      el.style.setProperty('--anim-width', capped + '%');
      el.querySelector?.(':scope'); // noop - used to ensure DOM path
      // We update the ::after via inline style using a small hack: create a child fill element
      const inner = document.createElement('div');
      inner.style.width = capped + '%';
      inner.style.height = '100%';
      inner.style.background = 'linear-gradient(90deg,#10b981,#3b82f6)';
      inner.style.transition = 'width 900ms ease';
      inner.style.borderRadius = '12px';
      el.innerHTML = ''; // clear placeholder text
      inner.className = 'progress-inner';
      el.appendChild(inner);
      const label = document.createElement('span');
      label.textContent = capped + '%';
      label.style.position = 'absolute';
      label.style.right = '8px';
      label.style.top = '-20px';
      label.style.fontSize = '13px';
      label.style.color = '#374151';
      el.appendChild(label);
    }, 80);
  });
});

// Open project demo (placeholder)
function openProject(url) {
  if (!url || url === '#' ) {
    alert('Demo link not provided — replace with your project URL.');
    return;
  }
  window.open(url, '_blank');
}

// Contact form handler: opens default mail client using mailto
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const visitorEmail = document.getElementById('visitorEmail').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail)) {
    alert('Please enter a valid email address.');
    return false;
  }

  // TODO: Replace the recipient with your actual Gmail address
  const recipient = 'YOUR.GMAIL@example.com';

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${visitorEmail}\n\nMessage:\n${message}\n\n--\nSent from portfolio site`);
  const mailto = `mailto:${recipient}?subject=${subject}&body=${body}`;
  // Open user's mail client
  window.location.href = mailto;
  return false;
}

function resetForm() {
  document.getElementById('contactForm').reset();
}