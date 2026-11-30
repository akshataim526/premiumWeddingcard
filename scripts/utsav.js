/**
 * Live Wedding Reverse Countdown Engine (Flip/Roll Animation) & Direct WhatsApp Wishes
 */
(() => {
  'use strict';

  function initCountdown() {
    const daysEl = document.getElementById('countDays');
    const hoursEl = document.getElementById('countHours');
    const minsEl = document.getElementById('countMins');
    const secsEl = document.getElementById('countSecs');

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    // Helper: Target Date calculation
    // If the config date has passed, automatically set target to upcoming wedding date
    let cfgDateStr = window.WEDDING_CONFIG?.date || '2027-02-18';
    let targetTime = new Date(`${cfgDateStr}T19:00:00+05:30`).getTime();
    
    // Safety check: ensure target time is in the future so it never shows 0 0 0 0
    const currentTime = new Date().getTime();
    if (isNaN(targetTime) || targetTime <= currentTime) {
      // Set to 45 days ahead as dynamic fallback
      targetTime = currentTime + (45 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000);
    }

    let prevValues = { days: '', hours: '', mins: '', secs: '' };

    function setWithRoll(el, newVal, key) {
      if (prevValues[key] !== newVal) {
        el.textContent = newVal;
        prevValues[key] = newVal;
        el.classList.remove('flip-tick');
        // Force reflow
        void el.offsetWidth;
        el.classList.add('flip-tick');
      }
    }

    function updateTimer() {
      const now = new Date().getTime();
      const diff = targetTime - now;

      if (diff <= 0) {
        setWithRoll(daysEl, '00', 'days');
        setWithRoll(hoursEl, '00', 'hours');
        setWithRoll(minsEl, '00', 'mins');
        setWithRoll(secsEl, '00', 'secs');
        const titleEl = document.getElementById('utsavTitle');
        if (titleEl) titleEl.textContent = 'The Auspicious Wedding Day is Here!';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setWithRoll(daysEl, String(days).padStart(2, '0'), 'days');
      setWithRoll(hoursEl, String(hours).padStart(2, '0'), 'hours');
      setWithRoll(minsEl, String(mins).padStart(2, '0'), 'mins');
      setWithRoll(secsEl, String(secs).padStart(2, '0'), 'secs');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // Setup WhatsApp Direct Message Link
  function setupWhatsApp() {
    const waBtn = document.getElementById('utsavWaBtn');
    if (!waBtn) return;

    const bride = window.WEDDING_CONFIG?.brideName || 'Aditi';
    const groom = window.WEDDING_CONFIG?.groomName || 'Rahul';
    const waNumber = window.WEDDING_CONFIG?.rsvpWhatsAppNumber || '';

    const defaultMsg = encodeURIComponent(
      `Heartiest Congratulations to dear ${bride} & ${groom}! 💐💍 We are delighted to receive your royal wedding invitation and look forward to celebrating your big day with you! ✨`
    );

    waBtn.href = waNumber
      ? `https://wa.me/${waNumber}?text=${defaultMsg}`
      : `https://api.whatsapp.com/send?text=${defaultMsg}`;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initCountdown();
      setupWhatsApp();
    });
  } else {
    initCountdown();
    setupWhatsApp();
  }
})();
