// ============================================================= NAV SCROLL STATE
var nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ============================================================= SCROLL REVEAL
(function () {
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('in');
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.15 });
    for (var i = 0; i < revealEls.length; i++) io.observe(revealEls[i]);
  } else {
    for (var j = 0; j < revealEls.length; j++) revealEls[j].classList.add('in');
  }
})();

// ============================================================= HAMBURGER MENU
var hamburgerBtn = document.getElementById('hamburgerBtn');
var menuOverlay = document.getElementById('menuOverlay');
var menuCloseBtn = document.getElementById('menuCloseBtn');

function openMenu() {
  menuOverlay.classList.add('open');
  hamburgerBtn.classList.add('open');
  document.body.classList.add('menu-locked');
}
function closeMenu() {
  menuOverlay.classList.remove('open');
  hamburgerBtn.classList.remove('open');
  document.body.classList.remove('menu-locked');
}
if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', function () {
    if (menuOverlay.classList.contains('open')) { closeMenu(); } else { openMenu(); }
  });
}
if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
if (menuOverlay) {
  menuOverlay.addEventListener('click', function (e) {
    if (e.target === menuOverlay) closeMenu();
  });
}
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && menuOverlay) closeMenu();
});

// ============================================================= BOOKING FORM (index page)
var AIRPORTS = {
  "Schweiz": ["Zürich", "Genf", "Basel", "Davos", "Lugano", "Sion"],
  "Deutschland": ["München", "Hamburg", "Berlin", "Frankfurt", "Düsseldorf"],
  "Frankreich": ["Paris", "Lyon", "Bordeaux", "Nizza"],
  "Italien": ["Mailand", "Rom", "Venedig"],
  "Österreich": ["Wien", "Salzburg", "Innsbruck"],
  "Vereinigtes Königreich": ["London", "Birmingham", "Glasgow"],
  "Spanien": ["Madrid", "Barcelona", "Sevilla"],
  "Portugal": ["Lissabon"],
  "Niederlande": ["Amsterdam"],
  "Belgien": ["Brüssel"],
  "Tschechien": ["Prag"],
  "Polen": ["Warschau", "Krakau"],
  "Ungarn": ["Budapest"],
  "Kroatien": ["Zagreb"],
  "Serbien": ["Belgrad"],
  "Schweden": ["Stockholm"],
  "Norwegen": ["Oslo"],
  "Dänemark": ["Kopenhagen"],
  "Finnland": ["Helsinki"]
};

function initAirportField(countryId, cityId, listId, defaultCountry, defaultCity) {
  var countrySel = document.getElementById(countryId);
  var cityInput = document.getElementById(cityId);
  var dataList = document.getElementById(listId);
  if (!countrySel || !cityInput || !dataList) return;

  var countryNames = Object.keys(AIRPORTS);
  for (var i = 0; i < countryNames.length; i++) {
    var opt = document.createElement('option');
    opt.value = countryNames[i];
    opt.textContent = countryNames[i];
    countrySel.appendChild(opt);
  }

  function refreshCities() {
    var cities = AIRPORTS[countrySel.value] || [];
    var html = '';
    for (var k = 0; k < cities.length; k++) {
      html += '<option value="' + cities[k] + '">';
    }
    dataList.innerHTML = html;
    cityInput.placeholder = cities.length ? ('z. B. ' + cities[0]) : 'Stadt wählen';
  }
  countrySel.addEventListener('change', function () {
    cityInput.value = '';
    refreshCities();
  });

  if (defaultCountry) countrySel.value = defaultCountry;
  refreshCities();
  if (defaultCity) cityInput.value = defaultCity;
}

function initBookingForm() {
  initAirportField('fromCountry', 'fromCity', 'fromCityList', 'Schweiz', 'Zürich');
  initAirportField('toCountry', 'toCity', 'toCityList', 'Italien', 'Mailand');

  var toggleBtns = document.querySelectorAll('.trip-toggle button');
  var returnField = document.getElementById('returnDateField');
  for (var i = 0; i < toggleBtns.length; i++) {
    toggleBtns[i].addEventListener('click', function (ev) {
      for (var b = 0; b < toggleBtns.length; b++) toggleBtns[b].classList.remove('active');
      ev.currentTarget.classList.add('active');
      if (returnField) returnField.classList.toggle('hidden', ev.currentTarget.getAttribute('data-trip') === 'oneway');
    });
  }

  var dateEl = document.getElementById('departDate');
  var returnEl = document.getElementById('returnDate');
  var today = new Date().toISOString().split('T')[0];
  if (dateEl) { dateEl.min = today; dateEl.value = today; }
  if (returnEl) {
    var in3 = new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0];
    returnEl.min = today;
    returnEl.value = in3;
  }
}

function quoteRoute() {
  var fromCityEl = document.getElementById('fromCity');
  var toCityEl = document.getElementById('toCity');
  var activeTripBtn = document.querySelector('.trip-toggle button.active');
  var fromCity = (fromCityEl && fromCityEl.value) || '—';
  var toCity = (toCityEl && toCityEl.value) || '—';
  var isRoundtrip = !!(activeTripBtn && activeTripBtn.getAttribute('data-trip') === 'roundtrip');
  var base = 1800 + Math.floor(Math.random() * 900);
  var total = isRoundtrip ? (base * 2 - 150) : base;
  var priceEl = document.getElementById('routePrice');
  var subEl = document.getElementById('routeSub');
  if (priceEl) priceEl.textContent = '≈ €' + total.toLocaleString('de-CH');
  if (subEl) subEl.textContent = fromCity + ' → ' + toCity + (isRoundtrip ? ' (hin & zurück)' : ' (einfach)') + ' · Demo-Anzeige';
}

function joinList(ev) {
  ev.preventDefault();
  var btn = ev.target.querySelector('button');
  btn.textContent = 'Danke!';
  btn.style.background = '#1a8f4c';
  return false;
}

function submitContact(ev) {
  ev.preventDefault();
  var btn = ev.target.querySelector('button[type=submit]');
  btn.textContent = 'Gesendet ✓';
  btn.style.background = '#1a8f4c';
  return false;
}

document.addEventListener('DOMContentLoaded', initBookingForm);

// ============================================================= ACCESS GATE
(function () {
  var GATE_USER = 'thomas';
  var GATE_PASS = 'redjetaviation';
  var form = document.getElementById('authForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var u = document.getElementById('authUser').value.trim().toLowerCase();
    var p = document.getElementById('authPass').value;
    var errorEl = document.getElementById('authError');
    if (u === GATE_USER && p === GATE_PASS) {
      try { sessionStorage.setItem('rj_auth', '1'); } catch (err) {}
      document.documentElement.classList.remove('locked');
      if (errorEl) errorEl.style.display = 'none';
    } else if (errorEl) {
      errorEl.style.display = 'block';
    }
  });
})();
