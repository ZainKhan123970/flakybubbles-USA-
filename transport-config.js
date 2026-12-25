/* =====================================================================
   Flaky Bubbles - Pet Transport settings
   Real values aaye to sirf is file mein replace karne hain.
   transport-booking.html aur transport-success.html dono isko load karte hain.
   ===================================================================== */
window.FB_CONFIG = {
  // 1. Google Maps (client ke Google Cloud account se).
  //    APIs to enable: "Places API (New)" and "Routes API".
  //    Key ko website domain par restrict karna zaroori hai.
  GOOGLE_MAPS_KEY: 'AIzaSyAHpfP57TjWQykX9yqHTfyFsxHGZlcTUGE',
  COUNTRY: 'us',                       // address search sirf is country mein

  // 2. WhatsApp number: country code ke saath, + ya spaces ke baghair
  WHATSAPP_NUMBER: '16823518650',      // dummy: site ka phone number, client se confirm karo

  // 3. Email notification (Formspree). formspree.io par form banao, ID yahan lagao
  FORMSPREE_URL: 'https://formspree.io/f/YOUR_FORM_ID',

  // 4. Payment (bank transfer). Customer poori payment karta hai, screenshot upload karta hai.
  PAYMENT_METHOD: 'Bank transfer (ACH)',
  ACCOUNT_TITLE: 'flakybubbles',
  BANK: {
    accountNumber: '679865629',
    routingNumber: '111000614',
    bankName: ''                       // optional, khali chhodo to nahi dikhega
  },
  QR_IMAGE: '',                        // optional: real QR ho to 'payment-qr.png' likho aur file folder mein rakho

  // 5. Contact (success page par dikhta hai)
  PHONE_DISPLAY: '+1 (682) 351 8650',
  PHONE_LINK: '+16823518650',

  // 6. Pricing (sab amounts cents mein: 2500 = $25.00). Client se final rates lo.
  PRICING: {
    baseFare: 2500,                    // har leg par base fare
    perMile: 200,                      // har mile ka rate
    minimumPerLeg: 4500,               // chhoti trip ka minimum
    extraPetPerLeg: 1500,              // pehle pet ke baad har extra pet
    afterHoursPerLeg: 1500,            // regular hours ke bahar
    regularHours: { start: 9, end: 18 },
    weightTiers: [                     // pet ka weight (lbs)
      { max: 25,       fee: 0,    label: 'Up to 25 lbs' },
      { max: 60,       fee: 1000, label: '26 to 60 lbs' },
      { max: 100,      fee: 2000, label: '61 to 100 lbs' },
      { max: Infinity, fee: 3500, label: 'Over 100 lbs' }
    ]
  }
};

/* Shared helpers (booking aur success page dono use karte hain) */
window.FB = (function () {
  const C = window.FB_CONFIG;
  const money = c => '$' + (c / 100).toFixed(2);
  const t12 = t => {
    if (!t) return '';
    const [h, m] = t.split(':').map(Number);
    return ((h + 11) % 12) + 1 + ':' + String(m).padStart(2, '0') + ' ' + (h >= 12 ? 'PM' : 'AM');
  };
  function bookingText(b) {
    const L = [];
    L.push('New pet transport booking ' + b.ref);
    L.push('');
    L.push('Trip: ' + (b.tripType === 'round' ? 'Round trip' : 'One way') + ' (' + b.purpose + ')');
    L.push('From: ' + b.pickup);
    L.push('To: ' + b.dropoff);
    L.push('Pick-up: ' + b.date + ' at ' + t12(b.time));
    if (b.tripType === 'round') L.push('Return: ' + b.returnDate + ' at ' + t12(b.returnTime));
    L.push('Pet: ' + b.petName + ' (' + b.petType + (b.breed ? ', ' + b.breed : '') + ', ' + b.weight + ' lbs, ' + b.pets + ' pet' + (Number(b.pets) > 1 ? 's' : '') + ')');
    if (b.petNotes) L.push('Pet notes: ' + b.petNotes);
    L.push('Owner: ' + b.ownerName + ', ' + b.phone + ', ' + b.email);
    if (b.pickupContact) L.push('Hand-over: ' + b.pickupContact + ' ' + b.pickupContactPhone);
    if (b.dropContact) L.push('Receiving: ' + b.dropContact + ' ' + b.dropContactPhone);
    if (b.driverNotes) L.push('Driver notes: ' + b.driverNotes);
    if (b.quote) {
      L.push('Distance: about ' + b.miles + ' miles one way');
      L.push('Amount paid: ' + money(b.quote.total));
    }
    L.push('Payment: bank transfer to ' + C.ACCOUNT_TITLE + ' (use ref ' + b.ref + ')');
    L.push('');
    L.push('Payment screenshot is attached.');
    return L.join('\n');
  }
  function waLink(b) {
    const base = 'https://wa.me/' + C.WHATSAPP_NUMBER;
    return b ? base + '?text=' + encodeURIComponent(bookingText(b)) : base;
  }
  return { money, t12, bookingText, waLink };
})();
