// "Follow the build" form. The form posts to the Brevo form set in its
// action attribute; until that address is set, the block stays hidden.
(function () {
  var form = document.querySelector("form.follow-form");
  if (!form) return;
  var action = form.getAttribute("action") || "";
  if (!/^https:\/\/[a-z0-9-]+\.sibforms\.com\/serve\//i.test(action)) return;
  var block = form.closest(".follow");
  block.hidden = false;
  var done = block.querySelector(".follow-done");
  var error = block.querySelector(".follow-error");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!form.reportValidity()) return;
    if (form.querySelector('[name="email_address_check"]').value) return;
    var button = form.querySelector("button");
    button.disabled = true;
    error.hidden = true;
    fetch(action, { method: "POST", body: new FormData(form), mode: "no-cors" })
      .then(function () { form.hidden = true; done.hidden = false; done.focus(); })
      .catch(function () { error.hidden = false; button.disabled = false; });
  });
})();
