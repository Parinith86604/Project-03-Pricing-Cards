/**
 * InternCircle Project 03 - Responsive Product Pricing Cards
 * JavaScript toggle for monthly / yearly billing cycles
 */

document.addEventListener("DOMContentLoaded", function () {
  var buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
  };
  var prices = document.querySelectorAll(".price");
  var unit = document.querySelectorAll(".unit");

  function setPeriod(period) {
    // Smooth transition effect on price text
    prices.forEach(function (p) {
      p.style.opacity = "0.2";
      setTimeout(function () {
        p.textContent = p.dataset[period];
        p.style.opacity = "1";
      }, 75);
    });

    unit.forEach(function (u) {
      u.textContent = period === "monthly" ? "per month" : "per year";
    });

    Object.keys(buttons).forEach(function (key) {
      if (buttons[key]) {
        buttons[key].setAttribute("aria-pressed", String(key === period));
        buttons[key].classList.toggle("active", key === period);
      }
    });
  }

  if (buttons.monthly && buttons.yearly) {
    buttons.monthly.addEventListener("click", function () {
      setPeriod("monthly");
    });

    buttons.yearly.addEventListener("click", function () {
      setPeriod("yearly");
    });

    // Default initialization
    setPeriod("monthly");
  }
});
