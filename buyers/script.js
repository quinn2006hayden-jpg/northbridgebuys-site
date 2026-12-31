(function () {
  const form = document.getElementById("buyerForm");
  const status = document.getElementById("status");
  if (!form || !status) return;

  const buyerEndpoint = "https://northbridge-capital.apps.grok.bot/api/buyers";

  function show(message, error) {
    status.className = "form-status " + (error ? "error" : "ok");
    status.textContent = message;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    let missing = false;
    form.querySelectorAll("[required]").forEach(function (el) {
      if (el.type === "checkbox" ? !el.checked : !el.value.trim()) missing = true;
    });
    const types = form.querySelectorAll('[name="property_type"]:checked').length;
    const rehab = form.querySelectorAll('[name="rehab"]:checked').length;
    if (missing || !types || !rehab) {
      show("Please complete all required fields and check the consent box.", true);
      return;
    }
    if (!form.checkValidity()) {
      show("Please enter a valid email address and valid prices.", true);
      return;
    }
    const min = document.getElementById("minPrice").value;
    const max = document.getElementById("maxPrice").value;
    if (min !== "" && Number(min) > Number(max)) {
      show("The minimum price cannot be higher than the maximum price.", true);
      return;
    }

    try {
      const formData = new FormData(form);
      const resp = await fetch(buyerEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const payload = await resp.json().catch(() => ({}));
      if (resp.ok) {
        show("Thank you. You are on the buyers list. We will email you when a matching property is available.", false);
        form.reset();
      } else {
        show(payload.error || "Something went wrong submitting the form. Please email us directly.", true);
      }
    } catch (_err) {
      show("Network error submitting the form. Please try again or email us directly.", true);
    }
  });
})();
