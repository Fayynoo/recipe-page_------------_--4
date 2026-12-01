"use strict";

// ЛР4. Індивідуальне завдання — Варіант 12: Вибір напою до страви.
const INDIVIDUAL_DRINKS = {
  coffee: {
    heading: "Espresso / Americano (85–90 °C)",
    text: "Rich roasted coffee notes balance the creamy butter and egg texture, especially with cheese or mushroom fillings."
  },
  "orange-juice": {
    heading: "Fresh Orange Juice (6–8 °C)",
    text: "Bright citrus acidity refreshes the palate and adds natural sweetness for a classic morning breakfast pairing."
  },
  "green-tea": {
    heading: "Sencha Green Tea (75–80 °C)",
    text: "Light grassy notes complement herb, spinach, or vegetable omelette fillings without overpowering delicate flavors."
  },
  "sparkling-water": {
    heading: "Sparkling Water (4–6 °C)",
    text: "Crisp carbonation and a slice of lemon cleanse the palate between bites of a rich, savory omelette."
  }
};

const individualDrinkButtons = document.querySelectorAll(".individual-drink-btn");
const individualDrinkHeading = document.querySelector("#individual-drink-heading");
const individualDrinkText = document.querySelector("#individual-drink-text");

function selectIndividualDrink(selectedButton) {
  const drinkKey = selectedButton.dataset.drink;
  const drinkData = INDIVIDUAL_DRINKS[drinkKey];

  if (!drinkData) {
    return;
  }

  individualDrinkButtons.forEach(function (button) {
    const isSelected = button === selectedButton;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  individualDrinkHeading.textContent = drinkData.heading;
  individualDrinkText.textContent = drinkData.text;
}

individualDrinkButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectIndividualDrink(button);
  });
});
