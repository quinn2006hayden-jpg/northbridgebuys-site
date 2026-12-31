(function () {
  const form = document.getElementById("sellerLeadForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  const leadEndpoint = "https://northbridge-capital.apps.grok.bot/api/leads";

  form.addEventListener("submit", async function (evt) {
    evt.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    const requiredIds = ["fullName", "propertyAddress", "phone", "email", "timeline"];
    for (const id of requiredIds) {
      const el = document.getElementById(id);
      if (!el || !el.value.trim()) {
        statusEl.className = "form-status error";
        statusEl.textContent = "Please complete all required fields.";
        el && el.focus();
        return;
      }
    }

    const consent = document.getElementById("consent");
    if (!consent || !consent.checked) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Please check the consent box so we have permission to respond to your inquiry.";
      consent && consent.focus();
      return;
    }

    try {
      const formData = new FormData(form);
      const resp = await fetch(leadEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const payload = await resp.json().catch(() => ({}));
      if (resp.ok) {
        statusEl.className = "form-status ok";
        statusEl.textContent = "Thank you. Your inquiry has been received. We will follow up by email.";
        form.reset();
      } else {
        statusEl.className = "form-status error";
        statusEl.textContent = payload.error || "Something went wrong submitting the form. Please email us directly.";
      }
    } catch (_err) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Network error submitting the form. Please try again or email us directly.";
    }
  });
})();
