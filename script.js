const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const orderForm = document.getElementById("orderForm");
const product = document.getElementById("product");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const deliveryDate = document.getElementById("deliveryDate");
const successMessage = document.getElementById("successMessage");

const fields = {
  fullName: {
    input: document.getElementById("fullName"),
    error: document.getElementById("nameError"),
    validate: (value) => value.trim().length >= 3 ? "" : "Please enter at least 3 characters."
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("emailError"),
    validate: (value) => /\S+@\S+\.\S+/.test(value) ? "" : "Please enter a valid email address."
  },
  phone: {
    input: document.getElementById("phone"),
    error: document.getElementById("phoneError"),
    validate: (value) => /^[0-9+\-\s]{10,15}$/.test(value.trim()) ? "" : "Please enter a valid phone number."
  },
  product: {
    input: product,
    error: document.getElementById("productError"),
    validate: (value) => value ? "" : "Please select a product."
  },
  quantity: {
    input: quantity,
    error: document.getElementById("quantityError"),
    validate: (value) => Number(value) >= 1 && Number(value) <= 10 ? "" : "Quantity must be between 1 and 10."
  },
  deliveryDate: {
    input: deliveryDate,
    error: document.getElementById("dateError"),
    validate: (value) => {
      if (!value) {
        return "Please choose a delivery date.";
      }
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today ? "" : "Delivery date cannot be in the past.";
    }
  }
};

function updateDateTime() {
  const now = new Date();
  currentDate.textContent = now.toLocaleDateString("en-ZA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  currentTime.textContent = now.toLocaleTimeString("en-ZA", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

let slideIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

function prevSlide() {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
}

function updateTotal() {
  const price = Number(product.value) || 0;
  const qty = Number(quantity.value) || 0;
  const total = price * qty;
  totalPrice.textContent = `R${total.toFixed(2)}`;
}

function showFieldError(fieldName) {
  const field = fields[fieldName];
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  field.input.classList.toggle("input-error", Boolean(message));
  return !message;
}

Object.keys(fields).forEach((key) => {
  fields[key].input.addEventListener("input", () => {
    showFieldError(key);
  });
  fields[key].input.addEventListener("change", () => {
    showFieldError(key);
  });
});

product.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);
prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = Object.keys(fields).every((key) => showFieldError(key));

  if (!isValid) {
    successMessage.textContent = "Please correct the highlighted errors before submitting.";
    successMessage.style.color = "#c0392b";
    return;
  }

  successMessage.textContent = `Thank you, ${fields.fullName.input.value.trim()}! Your order has been submitted successfully.`;
  successMessage.style.color = "#1f7a52";
  orderForm.reset();
  Object.keys(fields).forEach((key) => {
    fields[key].error.textContent = "";
    fields[key].input.classList.remove("input-error");
  });
  totalPrice.textContent = "R0.00";
});

deliveryDate.min = new Date().toISOString().split("T")[0];
updateDateTime();
updateTotal();
showSlide(slideIndex);
setInterval(updateDateTime, 1000);
setInterval(nextSlide, 4000);
