"use strict";

const partRequestForm = document.getElementById("part-request-form");
const partNameInput = document.getElementById("part-name");
const shopContact = document.querySelector(".stock-contact");

if (!partRequestForm || !partNameInput || !shopContact) {
  throw new Error("The stock page request form or shop contact is missing.");
}

partNameInput.addEventListener("input", () => {
  partNameInput.setCustomValidity("");
});

partRequestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const partName = partNameInput.value.trim();

  if (!partName) {
    partNameInput.setCustomValidity("Enter the part you are looking for.");
    partNameInput.reportValidity();
    return;
  }

  const message = `Hi, I am looking for ${partName}.`;
  const chatUrl = new URL(shopContact.href);
  chatUrl.searchParams.set("text", message);
  window.location.href = chatUrl.toString();
});
