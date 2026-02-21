/* root/script.js */
"use strict";

function qs(sel, parent = document) { return parent.querySelector(sel); }
function qsa(sel, parent = document) { return [...parent.querySelectorAll(sel)]; }

function setCurrentNav() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    qsa(".nav-links a").forEach(a => {
        const href = (a.getAttribute("href") || "").toLowerCase();
        if (href === path) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
    });
}

function initDestinationQuickFill() {
    const locationInput = qs("#location");
    if (!locationInput) return;

    qsa("[data-destination]").forEach(card => {
        card.addEventListener("click", () => {
            const value = card.getAttribute("data-destination");
            locationInput.value = value || "";
            locationInput.focus();
        });
    });
}

function initBookingForm() {
    const form = qs("#bookingForm");
    if (!form) return;

    const locationInput = qs("#location");
    const checkin = qs("#checkin");
    const checkout = qs("#checkout");
    const guests = qs("#guests");

    const msg = qs("#bookingMsg");

    function setMsg(text, ok = false) {
        if (!msg) return;
        msg.textContent = text;
        msg.style.color = ok ? "#0b6b2f" : "#b00020";
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const loc = locationInput.value.trim();
        const inDate = checkin.value;
        const outDate = checkout.value;
        const g = parseInt(guests.value, 10);

        if (!loc) return setMsg("Please enter a location.");
        if (!inDate) return setMsg("Please select a check-in date.");
        if (!outDate) return setMsg("Please select a check-out date.");
        if (outDate <= inDate) return setMsg("Check-out must be after check-in.");
        if (!Number.isFinite(g) || g < 1) return setMsg("Guests must be at least 1.");

        setMsg(`Search ready: ${loc} • ${inDate} to ${outDate} • ${g} guest(s).`, true);

        // For a static prototype, we just show a message.
        // If you build Assessment 2, this is where you'd submit to server or redirect with query params.
    });
}

function initContactForm() {
    const form = qs("#contactForm");
    if (!form) return;

    const name = qs("#fullName");
    const email = qs("#email");
    const message = qs("#message");

    const hintName = qs("#hintName");
    const hintEmail = qs("#hintEmail");
    const hintMsg = qs("#hintMsg");
    const success = qs("#contactSuccess");

    function setHint(el, text) { if (el) el.textContent = text; }
    function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let ok = true;
        setHint(hintName, "");
        setHint(hintEmail, "");
        setHint(hintMsg, "");
        if (success) success.textContent = "";

        if (!name.value.trim()) { setHint(hintName, "Please enter your name."); ok = false; }
        if (!isEmail(email.value.trim())) { setHint(hintEmail, "Please enter a valid email."); ok = false; }
        if (message.value.trim().length < 10) { setHint(hintMsg, "Message must be at least 10 characters."); ok = false; }

        if (!ok) return;

        if (success) {
            success.textContent = "Thanks — your message has been captured for this prototype (static site).";
        }
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setCurrentNav();
    initDestinationQuickFill();
    initBookingForm();
    initContactForm();
});