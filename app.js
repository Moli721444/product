"use strict";

const monthlyButton = document.getElementById("sarmila-monthly");

const yearlyButton = document.getElementById("sarmila-yearly");

const plans = document.getElementById("sarmila-plans");

const cards = Array.from(
    plans.querySelectorAll(".sarmila-card")
);

const selection = document.getElementById("sarmila-selection");

const priceFormat = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});

const mobileLayout = window.matchMedia("(max-width: 799px)");

let billingPeriod = "monthly";

let selectedCard = null;

function updateSelection() {

    if (!selectedCard) {

        selection.textContent =
            "Select a plan to preview your choice.";

        return;

    }

    const price = selectedCard.querySelector(".sarmila-price");

    const unit = billingPeriod === "monthly"
        ? "per month"
        : "per year";

    selection.textContent =
        selectedCard.dataset.plan +
        " selected — " +
        priceFormat.format(
            Number(price.dataset[billingPeriod])
        ) +
        " " +
        unit +
        ".";

}

function setBillingPeriod(period) {

    billingPeriod = period;

    const yearly = period === "yearly";

    monthlyButton.classList.toggle(
        "sarmila-active",
        !yearly
    );

    yearlyButton.classList.toggle(
        "sarmila-active",
        yearly
    );

    monthlyButton.setAttribute(
        "aria-pressed",
        String(!yearly)
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(yearly)
    );

    cards.forEach(card => {

        const price = card.querySelector(".sarmila-price");

        const unit = card.querySelector(".sarmila-unit");

        const detail = card.querySelector(
            ".sarmila-billing-detail"
        );

        price.textContent = priceFormat.format(
            Number(price.dataset[period])
        );

        unit.textContent = yearly
            ? "/ year"
            : "/ month";

        detail.textContent = yearly
            ? "Billed once a year"
            : "Billed monthly";

    });

    updateSelection();

}

function selectPlan(card) {

    selectedCard = card;

    cards.forEach(item => {

        const button = item.querySelector(
            ".sarmila-plan-button"
        );

        const isSelected = item === selectedCard;

        item.classList.toggle(
            "sarmila-selected",
            isSelected
        );

        button.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

        button.textContent = isSelected
            ? "Selected"
            : "Choose " + item.dataset.plan;

        button.setAttribute(
            "aria-label",
            isSelected
                ? item.dataset.plan + " plan selected"
                : "Choose " + item.dataset.plan + " plan"
        );

    });

    updateSelection();

}

function arrangeCards() {

    const activeElement = document.activeElement;

    const popular = cards.find(card =>
        card.classList.contains("sarmila-popular")
    );

    const ordered = mobileLayout.matches
        ? [
            popular,
            ...cards.filter(card => card !== popular)
        ]
        : cards;

    if (
        Array.from(plans.children).some(
            (card, index) => card !== ordered[index]
        )
    ) {

        ordered.forEach(card => {

            plans.append(card);

        });

        if (
            activeElement &&
            plans.contains(activeElement)
        ) {

            activeElement.focus();

        }

    }

}

monthlyButton.addEventListener("click", () => {

    setBillingPeriod("monthly");

});

yearlyButton.addEventListener("click", () => {

    setBillingPeriod("yearly");

});

cards.forEach(card => {

    card.querySelector(".sarmila-plan-button")
        .addEventListener("click", () => {

            selectPlan(card);

        });

});

mobileLayout.addEventListener("change", arrangeCards);

arrangeCards();

setBillingPeriod("monthly");