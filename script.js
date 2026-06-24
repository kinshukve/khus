// ============================================
// CARD DATA — edit the text inside each "body" to make it yours
// ============================================
const cards = [
  {
    label: "open when you're sad",
    seal: "♡",
    colorClass: "c1",
    body: `
      <p>Hey. I don't know exactly what's going on, but I know you're carrying something heavy right now, and I wanted you to have these words for it.</p>
      <p>It's okay to not be okay. You don't have to perform "fine" for anyone today, least of all me. Cry if you need to, go quiet if you need to, eat cereal for dinner if that's what gets you through.</p>
      <p>You are not too much. You are not a burden. This feeling is a weather system passing through you, not the forecast for the rest of your life.</p>
      <p>I'm not going anywhere. Whenever you're ready, come find me — or just sit with this letter a little longer. Either is fine.</p>
    `
  },
  {
    label: "open when you're stressed",
    seal: "✺",
    colorClass: "c3",
    body: `
      <p>Okay. Breathe with me for a second — in for four, hold for four, out for four. Again.</p>
      <p>Whatever pile is in front of you right now, I promise it is smaller than it feels at 11pm with too many tabs open. You don't have to solve all of it tonight.</p>
      <p>Pick the one true next step. Just one. Not the whole mountain — one foot, one stone.</p>
      <p>You've gotten through every hard week you've ever had. This one is no different, and you've got me in your corner cheering embarrassingly loud.</p>
    `
  },
  {
    label: "open when you miss me",
    seal: "✦",
    colorClass: "c2",
    body: `
      <p>I miss you too. Probably right now, at this exact second, in some annoyingly inconvenient way — like mid-grocery-run or halfway through a meeting.</p>
      <p>Distance is just the boring logistics part of a friendship that isn't actually going anywhere. The important part — you, me, this — is unaffected.</p>
      <p>Go look at our favorite stupid photo. Replay the joke that still makes no sense to anyone else. Text me something completely unrelated to "I miss you," and I'll know exactly what it means.</p>
      <p>See you soon. Always sooner than it feels.</p>
    `
  },
  {
    label: "open when you need motivation",
    seal: "✹",
    colorClass: "c4",
    body: `
      <p>Get up. I know, I know — but get up.</p>
      <p>You have wanted this for a while now, and wanting it quietly from the couch isn't going to finish it for you. The version of you on the other side of this is going to be so glad you didn't quit on a random Tuesday.</p>
      <p>You don't need to feel ready. Readiness is a myth people tell themselves to stay comfortable. You just need to start, badly if necessary, and let momentum do the rest.</p>
      <p>I believe in you more than is probably reasonable. Go prove me right.</p>
    `
  },
  {
    label: "open when you feel like giving up",
    seal: "❀",
    colorClass: "c0",
    body: `
      <p>Stop. Don't decide anything big tonight.</p>
      <p>Whatever this is — it is lying to you a little right now, the way exhaustion and pain always do. They make "forever" out of "right now."</p>
      <p>You have made it through every single day you were sure you couldn't. Every one. That's not luck, that's you.</p>
      <p>You don't have to want to keep going. You just have to let me want it for you, for tonight. Tomorrow, ask me again and I'll say the same thing: stay. I need you in this story.</p>
      <p style="margin-top:1.4rem;">If it's worse than a bad day — if you're really not safe — please reach out to a crisis line or someone near you right now. You matter too much for me to pretend this letter is enough on its own.</p>
    `
  }
];

// ============================================
// RENDER ENVELOPES ON THE DESK
// ============================================
const envelopesEl = document.getElementById('envelopes');
const tilts = [-3, 2, -1.5, 3, -2.5, 1.5];

cards.forEach((card, i) => {
  const btn = document.createElement('button');
  btn.className = `env-card ${card.colorClass}`;
  btn.style.setProperty('--tilt', `${tilts[i % tilts.length]}deg`);
  btn.setAttribute('aria-label', card.label);
  btn.dataset.index = i;

  btn.innerHTML = `
    <span class="env-shape">
      <span class="env-back"></span>
      <span class="env-flap"></span>
      <span class="env-seal">${card.seal}</span>
      <span class="env-label">${card.label}</span>
    </span>
  `;

  btn.addEventListener('click', () => openLetter(i));
  envelopesEl.appendChild(btn);
});

// ============================================
// OPEN / CLOSE LETTER OVERLAY
// ============================================
const overlay = document.getElementById('overlay');
const overlayBg = document.getElementById('overlayBg');
const envelopeBig = document.getElementById('envelopeBig');
const letterLabel = document.getElementById('letterLabel');
const letterText = document.getElementById('letterText');
const closeBtn = document.getElementById('closeBtn');
const letter = document.getElementById('letter');

let lastFocused = null;

function colorVars(colorClass){
  const map = {
    c0: ['#F4D9C6', '#E0AE82'],
    c1: ['#E8B4BC', '#D38A95'],
    c2: ['#DCD2E8', '#B6A4CC'],
    c3: ['#F6E2A6', '#E2C16A'],
    c4: ['#C9E0D6', '#9FC9B6'],
  };
  return map[colorClass] || map.c0;
}

function openLetter(index){
  const card = cards[index];
  const [light, dark] = colorVars(card.colorClass);

  envelopeBig.style.setProperty('--env-color', light);
  envelopeBig.style.setProperty('--env-color-dark', dark);
  document.getElementById('seal').textContent = card.seal;
  letterLabel.textContent = card.label;
  letterText.innerHTML = card.body;
  letter.scrollTop = 0;

  lastFocused = document.activeElement;
  overlay.classList.remove('is-closing');
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  setTimeout(() => closeBtn.focus(), 500);
}

function closeLetter(){
  overlay.classList.add('is-closing');
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  setTimeout(() => {
    overlay.classList.remove('is-closing');
    if (lastFocused) lastFocused.focus();
  }, 550);
}

closeBtn.addEventListener('click', closeLetter);
overlayBg.addEventListener('click', closeLetter);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('is-open')){
    closeLetter();
  }
});
