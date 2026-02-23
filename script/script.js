(() => {
    "use strict";

    // ===== Year in footer =====
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // ===== Mobile Navigation  =====
    const navToggle = document.querySelector("[data-nav-toggle]");
    const nav = document.getElementById("primary-navigation");
    const mobileMQ = window.matchMedia("(max-width: 700px)");

    if (navToggle && nav) {
        const focusable = () => nav.querySelector('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');

        function setOpen(open) {
            // mobile dropdown uses body class
            if (mobileMQ.matches) {
                document.body.classList.toggle("nav-open", open);
            } else {
                // on desktop nav is always visible and we never want "stuck hidden"
                document.body.classList.remove("nav-open");
                open = false;
            }

            navToggle.setAttribute("aria-expanded", String(open));
            navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

            if (open && mobileMQ.matches) {
                const first = focusable();
                if (first) first.focus();
            }
        }

        // initial state
        setOpen(false);

        navToggle.addEventListener("click", () => {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setOpen(!isOpen);
        });

        // close on outside click 
        document.addEventListener("click", (e) => {
            if (!mobileMQ.matches) return;
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            if (!isOpen) return;

            const target = e.target;
            if (!nav.contains(target) && !navToggle.contains(target)) setOpen(false);
        });

        // close on Escape 
        document.addEventListener("keydown", (e) => {
            if (!mobileMQ.matches) return;
            if (e.key === "Escape") setOpen(false);
        });

        // if resizing/orientation change, reset safely
        mobileMQ.addEventListener("change", () => setOpen(false));
    }

    // ===== Destination cards =====
    const locationInput = document.getElementById("location");
    const cards = document.querySelectorAll(".dest-card[data-destination]");
    if (cards.length && locationInput) {
        function activateCard(card) {
            const dest = card.getAttribute("data-destination") || "";
            locationInput.value = dest;
            locationInput.focus({ preventScroll: false });
            locationInput.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        cards.forEach((card) => {
            card.addEventListener("click", () => activateCard(card));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    activateCard(card);
                }
            });
        });
    }

    // ===== Booking form  =====
    const bookingForm = document.getElementById("bookingForm");
    const bookingMsg = document.getElementById("bookingMsg");
    if (bookingForm && bookingMsg) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const location = (document.getElementById("location")?.value || "").trim();
            const checkin = document.getElementById("checkin")?.value || "";
            const checkout = document.getElementById("checkout")?.value || "";
            const guests = document.getElementById("guests")?.value || "1";

            if (!location) {
                bookingMsg.textContent = "Please enter a location.";
                return;
            }
            bookingMsg.textContent = `Searching: ${location} — ${checkin || "no check-in"} to ${checkout || "no check-out"} — ${guests} guest(s).`;
        });
    }

    // ===== Contact form  =====
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        const name = document.getElementById("fullName");
        const email = document.getElementById("email");
        const msg = document.getElementById("message");
        const hintName = document.getElementById("hintName");
        const hintEmail = document.getElementById("hintEmail");
        const hintMsg = document.getElementById("hintMsg");
        const success = document.getElementById("contactSuccess");

        function setHint(el, text) {
            if (el) el.textContent = text;
        }

        function validEmail(v) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        }

        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const n = (name?.value || "").trim();
            const em = (email?.value || "").trim();
            const m = (msg?.value || "").trim();

            setHint(hintName, "");
            setHint(hintEmail, "");
            setHint(hintMsg, "");
            if (success) success.textContent = "";

            let ok = true;

            if (!n) { setHint(hintName, "Please enter your full name."); ok = false; }
            if (!em) { setHint(hintEmail, "Please enter your email address."); ok = false; }
            else if (!validEmail(em)) { setHint(hintEmail, "Please enter a valid email address."); ok = false; }
            if (!m) { setHint(hintMsg, "Please enter a message."); ok = false; }

            if (!ok) return;

            if (success) success.textContent = "Message sent (prototype). We’ll get back to you soon.";
            contactForm.reset();
        });
    }
})();