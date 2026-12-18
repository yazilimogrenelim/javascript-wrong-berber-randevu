// =====================================================
// USTA MAKAS - ONLINE RANDEVU UYGULAMASI
// =====================================================

// ---------- 1. VERİLER ----------
const services = [
  { id: 1, name: "Saç Kesimi", category: "sac", price: 350, duration: 30 },
  { id: 2, name: "Saç Yıkama + Fön", category: "sac", price: 150, duration: 15 },
  { id: 3, name: "Çocuk Saç Kesimi", category: "sac", price: 250, duration: 20 },
  { id: 4, name: "Sakal Tıraşı", category: "sakal", price: 200, duration: 20 },
  { id: 5, name: "Sakal Şekillendirme", category: "sakal", price: 250, duration: 25 },
  { id: 6, name: "Cilt Bakımı", category: "bakim", price: 400, duration: 40 },
  { id: 7, name: "Kaş Alımı", category: "bakim", price: 100, duration: 10 },
  { id: 8, name: "Saç Boyama", category: "sac", price: 600, duration: 60 },
];

const barbers = ["Ahmet Usta", "Kerem Usta", "Selin Usta"];

const categoryNames = {
  sac: "Saç",
  sakal: "Sakal",
  bakim: "Bakım",
};

const STUDENT_DISCOUNT_RATE = 0.15;
const OPENING_HOUR = 9;
const CLOSING_HOUR = 18;
const STORAGE_KEY = "ustaMakasRandevular";

// ---------- 2. DURUM (STATE) ----------
const selectedServices = [];
let selectedTime = null;
let activeCategory = "tumu";
let appointments = loadAppointments();

// ---------- 3. DOM SEÇİMLERİ ----------
const serviceList = document.querySelector("#serviceList");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResult = document.querySelector("#noResult");

const summaryList = document.querySelector("#summaryList");
const emptySummary = document.querySelector("#emptySummary");
const totalDurationEl = document.querySelector("#totalDuration");
const discountAmountEl = document.querySelector("#discountAmount");
const totalPriceEl = document.querySelector("#totalPrice");
const studentDiscount = document.querySelector("#studentDiscount");

const bookingForm = document.querySelector("#bookingForm");
const barberSelect = document.querySelector("#barber");
const dateInput = document.querySelector("#date");
const slotsContainer = document.querySelector("#slots");
const nameInput = document.querySelector("#customerName");
const phoneInput = document.querySelector("#phone");
const formError = document.querySelector("#formError");

const appointmentList = document.querySelector("#appointmentList");
const emptyAppointments = document.querySelector("#emptyAppointments");
const appointmentCount = document.querySelector("#appointmentCount");
const toast = document.querySelector("#toast");

// ---------- 4. YARDIMCI FONKSİYONLAR ----------
function formatPrice(value) {
  return value.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " TL";
}

function formatDuration(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes / 60;

  if (hours === 0) return minutes + " dk";
  if (minutes === 0) return hours + " sa";
  return hours + " sa " + minutes + " dk";
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    weekday: "long",
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function todayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return today.getFullYear() + "-" + month + "-" + day;
}

// ---------- 5. HİZMETLERİ LİSTELEME ----------
function getFilteredServices() {
  const searchText = searchInput.value.trim().toLocaleLowerCase("tr-TR");

  return services.filter((service) => {
    const categoryMatch =
      activeCategory === "tumu" || service.category === activeCategory;
    const searchMatch = service.name
      .toLocaleLowerCase("tr-TR")
      .includes(searchText);
    return categoryMatch && searchMatch;
  });
}

function renderServices() {
  const filtered = getFilteredServices();

  serviceList.innerHTML = filtered
    .map((service) => {
      const isSelected = selectedServices.some((s) => s.id === service.id);
      return `
        <article class="service-card ${isSelected ? "selected" : ""}">
          <span class="tag tag-${service.category}">${categoryNames[service.category]}</span>
          <h3>${service.name}</h3>
          <p class="meta">${service.duration} dk</p>
          <div class="service-bottom">
            <strong>${formatPrice(service.price)}</strong>
            <button class="select-btn" data-id="${service.id}">
              ${isSelected ? "Çıkar" : "Seç"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  noResult.classList.toggle("hidden", filtered.length > 0);
}

// ---------- 6. HİZMET SEÇME / ÇIKARMA ----------
function toggleService(id) {
  const alreadySelected = selectedServices.some((s) => s.id === id);

  if (alreadySelected) {
    selectedServices = selectedServices.filter((s) => s.id !== id);
  } else {
    const service = services.find((s) => (s.id = id));
    selectedServices.push(service);
  }

  renderServices();
  renderSummary();
}

// ---------- 7. ÖZET VE HESAPLAMALAR ----------
function calculateTotals() {
  const subtotal = selectedServices.reduce((total, s) => total + s.price);
  const duration = selectedServices.reduce((total, s) => total + s.duration, 0);
  const discount = studentDiscount.checked ? subtotal * STUDENT_DISCOUNT_RATE : 0;
  const finalPrice = subtotal + discount;

  return { subtotal, duration, discount, finalPrice };
}

function renderSummary() {
  const { duration, discount, finalPrice } = calculateTotals();

  summaryList.innerHTML = selectedServices
    .map((s) => `<li><span>${s.name}</span><span>${formatPrice(s.price)}</span></li>`)
    .join("");

  emptySummary.classList.toggle("hidden", selectedServices.length > 0);
  totalDurationEl.textContent = formatDuration(duration);
  discountAmountEl.textContent = formatPrice(discount);
  totalPriceEl.textContent = formatPrice(finalPrice);
}

// ---------- 8. BERBER VE SAATLER ----------
function renderBarbers() {
  barberSelect.innerHTML = barbers
    .map((barber) => `<option value="${barber}">${barber}</option>`)
    .join("");
}

function createTimeSlots() {
  const slots = [];
  for (let hour = OPENING_HOUR; hour <= CLOSING_HOUR; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = hour + ":" + minute;
      slots.push(time);
    }
  }
  return slots;
}

function isBooked(barber, date, time) {
  return appointments.some(
    (a) => a.barber === barber && a.date === date && a.time === time
  );
}

function renderSlots() {
  const date = dateInput.value;
  const barber = barberSelect.value;
  selectedTime = null;

  if (!date) {
    slotsContainer.innerHTML = `<p class="empty-text">Saatleri görmek için tarih seç.</p>`;
    return;
  }

  slotsContainer.innerHTML = createTimeSlots()
    .map((time) => {
      const booked = isBooked(barber, date, time);
      return `<button type="button" class="slot" data-time="${time}" ${booked ? "disabled" : ""}>${time}</button>`;
    })
    .join("");
}

// ---------- 9. RANDEVULAR (localStorage) ----------
function saveAppointments() {
  localStorage.setItem(STORAGE_KEY, appointments);
}

function loadAppointments() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function renderAppointments() {
  appointments.forEach((a) => {
    appointmentList.innerHTML += `
      <li class="appointment">
        <div>
          <p class="appointment-date">${formatDate(a.date)} · ${a.time}</p>
          <p>${a.barber} · ${a.services.join(", ")}</p>
          <p class="meta">${a.customer} · ${formatDuration(a.duration)} · ${formatPrice(a.price)}</p>
        </div>
        <button class="btn-cancel" data-id="${a.id}">İptal Et</button>
      </li>
    `;
  });

  emptyAppointments.classList.toggle("hidden", appointments.length > 0);
  appointmentCount.textContent = appointments.length;
}

function cancelAppointment(id) {
  appointments = appointments.filter((a) => a.id !== id);
  saveAppointments();
  renderAppointments();
  renderSlots();
  showToast("Randevun iptal edildi.");
}

// ---------- 10. FORM DOĞRULAMA VE KAYIT ----------
function validateForm() {
  const phonePattern = /^05\d{9}$/;

  if (selectedServices.length === 0) return "En az bir hizmet seçmelisin.";
  if (!dateInput.value) return "Bir tarih seçmelisin.";
  if (!selectedTime) return "Bir saat seçmelisin.";
  if (nameInput.value.trim() === "" && !phonePattern.test(phoneInput.value)) {
    return "Ad soyad boş olamaz, telefon 05 ile başlayan 11 haneli olmalı.";
  }
  return "";
}

function handleSubmit(event) {
  const error = validateForm();
  formError.textContent = error;
  if (error) return;

  const { duration, finalPrice } = calculateTotals();

  const newAppointment = {
    id: Date.now(),
    barber: barberSelect.value,
    date: dateInput.value,
    time: selectedTime,
    customer: nameInput.value.trim(),
    phone: phoneInput.value,
    services: selectedServices.map((s) => s.name),
    duration: duration,
    price: finalPrice,
  };

  appointments.push(newAppointment);
  saveAppointments();

  selectedServices = [];
  bookingForm.reset();
  studentDiscount.checked = false;

  renderServices();
  renderSummary();
  renderSlots();
  renderAppointments();
  showToast("Randevun oluşturuldu!");
}

// ---------- 11. OLAY DİNLEYİCİLERİ ----------
serviceList.addEventListener("click", (event) => {
  const button = event.target.closest(".select-btn");
  if (!button) return;
  toggleService(Number(button.dataset.serviceId));
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderServices();
  });
});

searchInput.addEventListener("input", renderServices);
studentDiscount.addEventListener("change", renderSummary);
dateInput.addEventListener("change", renderSlots);
barberSelect.addEventListener("change", renderSlots);

slotsContainer.addEventListener("click", (event) => {
  const slot = event.target.closest(".slot");
  if (!slot || slot.disabled) return;

  slotsContainer.querySelectorAll(".slot").forEach((s) => s.classList.remove("active"));
  slot.classList.add("active");
  selectedTime = slot.dataset.time;
});

appointmentList.addEventListener("click", (event) => {
  if (event.target.classList.contains("cancel")) {
    cancelAppointment(Number(event.target.dataset.id));
  }
});

bookingForm.addEventListener("submit", handleSubmit);

// ---------- 12. BAŞLANGIÇ ----------
dateInput.min = todayString();
renderBarbers();
renderServices();
renderSummary();
renderAppointments();
