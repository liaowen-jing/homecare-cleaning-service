const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");
const links = navigation.querySelectorAll("a");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("is-open");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
    });
});


const form = document.querySelector("#booking-form");
const input = document.querySelector("#name");
const email = document.querySelector("#email");
const select = document.querySelector("#service");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    message.textContent = "";

    const inputValue = input.value;
    const emailValue = email.value;
    const serviceValue = select.value;

    if (inputValue.trim() === "") {
        message.textContent = "Please enter your name.";
        return;

    } else if (emailValue.trim() === "" || !emailValue.includes("@")) {
        message.textContent = "Please enter a valid email.";
        return;

    } else if (serviceValue === "") {
        message.textContent = "Please select a service.";
        return;
    }

    message.textContent = "Booking submitted successfully!";

    form.reset();

});



// Select HTML Elements

const calculatorService = document.querySelector("#calculator-service");
const description = document.querySelector("#service-description");

const quantityInput = document.querySelector("#quantity");
const calculateBtn = document.querySelector("#calculate");
const result = document.querySelector("#result");
const whatsappOrderBtn = document.querySelector("#whatsapp-order");
const fillBookingBtn = document.querySelector("#fill-booking");
const orderDetails = document.querySelector("#order-details");

// Update Service Description

function updateDescription() {

    if (calculatorService.value === "80") {

        description.textContent = "General house cleaning";

    } else if (calculatorService.value === "150") {

        description.textContent = "Detailed kitchen and bathroom cleaning";

    } else if (calculatorService.value === "250") {

        description.textContent = "Prepare your home before moving in";

    }

}

let quantity;
let finalTotal;
let isCalculated = false;
// Listen for Service Changes

calculatorService.addEventListener("change", updateDescription);

// Show Default Description

updateDescription();

quantityInput.addEventListener("input", () => {
   isCalculated = false;
});

calculatorService.addEventListener("change", () => {
   isCalculated = false;
});


// Calculate Order

calculateBtn.addEventListener("click", () => {

    // Read Price and Quantity

    const price = Number(calculatorService.value);
    const quantityValue = quantityInput.value;


    // Check Empty Quantity

    if (quantityValue.trim() === "") {

        result.textContent = "Quantity required";
        return;

    }


    // Convert Quantity to Number

    quantity = Number(quantityValue);


    // Validate Quantity

    if (quantity <= 0 || !Number.isInteger(quantity) || isNaN(quantity)) {

        result.textContent = "Invalid quantity";
        return;

    }


    // Calculate Subtotal

    const total = price * quantity;


    // Calculate Discount

    let discount = 0;

    if (total >= 200) {

        discount = 30;

    } else if (total >= 100) {

        discount = 10;

    }


    // Calculate Final Total

    finalTotal = total - discount;
    isCalculated = true;

    // Display Order Summary

    result.textContent = `Service: ${calculatorService.options[calculatorService.selectedIndex].text}
Quantity: ${quantity}
Subtotal: RM${total.toFixed(2)}
Discount: RM${discount.toFixed(2)}
Final Total: RM${finalTotal.toFixed(2)}`;

});

whatsappOrderBtn.addEventListener("click", () => {
   if(isCalculated === false) {
      result.textContent = "Please calculate your order again.";
      return;
   }
   if(quantity === undefined || finalTotal === undefined) {
       result.textContent = "Please calculate your order first.";
       return;
   }


   const service = calculatorService.options[calculatorService.selectedIndex].text;
   const message = `Service: ${service}
   Quantity: ${quantityInput.value}
   Final Total: RM${finalTotal.toFixed(2)}`;
   
   const encodedMessage = encodeURIComponent(message);
   const phone = "60127648598";
   const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
   window.open(whatsappUrl, "_blank");
});

fillBookingBtn.addEventListener("click", () => {
   if(isCalculated === false) {
      result.textContent = "Please calculate your order first.";
      return;
   }

   const serviceName = calculatorService.options[calculatorService.selectedIndex].text;
   const orderQuantity = quantity;
   const orderPrice = finalTotal;

   orderDetails.value = `Service: ${serviceName}
   Quantity: ${orderQuantity}
    Final Total: RM${orderPrice.toFixed(2)}`;
});
