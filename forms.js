// ============================================================
// PASTE YOUR WEB3FORMS ACCESS KEY BETWEEN THE QUOTES BELOW.
// This one key runs every form on the site.
// Get a free key at https://web3forms.com
// ============================================================
const WEB3FORMS_KEY = "";

const INSTAGRAM = '<a href="https://www.instagram.com/tedxsunwayuniversity/" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">message us on Instagram</a>';

document.querySelectorAll("form[data-subject]").forEach((form) => {
    const button = form.querySelector('button[type="submit"]');
    const buttonText = button.textContent;
    const status = form.querySelector(".form-status");

    function show(message, ok) {
        status.innerHTML = message;
        status.style.color = ok ? "#7ddc9a" : "#ff8a9b";
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (button.disabled) return;

        const data = Object.fromEntries(new FormData(form));
        if (data.botcheck) return; // hidden box that only spam bots tick

        if (!WEB3FORMS_KEY) {
            show("This form isn't open yet. Please " + INSTAGRAM + " instead.", false);
            return;
        }

        button.disabled = true;
        button.textContent = "Sending...";
        status.textContent = "";

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: form.dataset.subject,
                    from_name: "TEDxSunwayUniversity Website",
                    ...data
                })
            });
            const result = await response.json();
            if (!result.success) throw new Error(result.message);
            form.reset();
            show(form.dataset.thanks, true);
        } catch (err) {
            console.error("Form error:", err);
            show("Your message wasn't sent. Please try again, or " + INSTAGRAM + ".", false);
        } finally {
            button.disabled = false;
            button.textContent = buttonText;
        }
    });
});

// Clear old messages when someone starts typing again
document.addEventListener("input", (e) => {
    const status = e.target.closest("form")?.querySelector(".form-status");
    if (status) status.textContent = "";
});
