const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const form = document.getElementById("fashionForm");
const itemSelect = document.getElementById("itemSelect");
const itemQuantity = document.getElementById("itemQuantity");
const pickupDate = document.getElementById("pickupDate");
const totalAmount = document.getElementById("totalAmount");
const successBox = document.getElementById("successBox");

const validators = {
  customerName: {
    input: document.getElementById("customerName"),
    error: document.getElementById("customerNameError"),
    validate: (value) => value.trim().length >= 3 ? "" : "Please enter a valid full name."
  },
  customerEmail: {
    input: document.getElementById("customerEmail"),
    error: document.getElementById("customerEmailError"),
    validate: (value) => /\S+@\S+\.\S+/.test(value) ? "" : "Please enter a valid email."
  },
  customerPhone: {
    input: document.getElementById("customerPhone"),
    error: document.getElementById("customerPhoneError"),
    validate: (value) => /^[0-9+\-\s]{10,15}$/.test(value.trim()) ? "" : "Please enter a valid phone number."
  },
  itemSelect: {
    input: itemSelect,
    error: document.getElementById("itemSelectError"),
    validate: (value) => value ? "" : "Please select an item."
  },
  itemSize: {
    input: document.getElementById("itemSize"),
    error: document.getElementById("itemSizeError"),
    validate: (value) => value ? "" : "Please choose a size."
  },
  itemQuantity: {
    input: itemQuantity,
    error: document.getElementById("itemQuantityError"),
    validate: (value) => Number(value) >= 1 && Number(value) <= 8 ? "" : "Quantity must be between 1 and 8."
  },
  pickupDate: {
    input: pickupDate,
    error: document.getElementById("pickupDateError"),
    validate: (value) => {
      if (!value) {
        return "Please choose a pickup or delivery date.";
      }
      const chosenDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosenDate >= today ? "" : "Date cannot be in the past.";
    }
  }
};

function renderDateTime() {
  const now = new Date();
  currentDate.textContent = now.toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  currentTime.textContent = now.toLocaleTimeString("en-ZA", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

let activeSlide = 0;

function showSlide(index) {
  slides.forEach((slide, position) => {
    slide.classList.toggle("active", position === index);
  });
}

function nextSlide() {
  activeSlide = (activeSlide + 1) % slides.length;
  showSlide(activeSlide);
}

function prevSlide() {
  activeSlide = (activeSlide - 1 + slides.length) % slides.length;
  showSlide(activeSlide);
}

function updatePrice() {
  const price = Number(itemSelect.value) || 0;
  const qty = Number(itemQuantity.value) || 0;
  totalAmount.textContent = `R${(price * qty).toFixed(2)}`;
}

function validateField(fieldName) {
  const field = validators[fieldName];
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  field.input.classList.toggle("field-error", Boolean(message));
  return !message;
}

Object.keys(validators).forEach((fieldName) => {
  validators[fieldName].input.addEventListener("input", () => validateField(fieldName));
  validators[fieldName].input.addEventListener("change", () => validateField(fieldName));
});

itemSelect.addEventListener("change", updatePrice);
itemQuantity.addEventListener("input", updatePrice);
prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = Object.keys(validators).every((fieldName) => validateField(fieldName));

  if (!isValid) {
    successBox.textContent = "Please fix the form errors before submitting your order.";
    successBox.style.color = "#c73b3b";
    return;
  }

  successBox.textContent = `Order successful. Thank you, ${validators.customerName.input.value.trim()}!`;
  successBox.style.color = "#1c8b63";
  form.reset();
  totalAmount.textContent = "R0.00";

  Object.keys(validators).forEach((fieldName) => {
    validators[fieldName].error.textContent = "";
    validators[fieldName].input.classList.remove("field-error");
  });
});

pickupDate.min = new Date().toISOString().split("T")[0];
renderDateTime();
showSlide(activeSlide);
updatePrice();
setInterval(renderDateTime, 1000);
setInterval(nextSlide, 4500);
