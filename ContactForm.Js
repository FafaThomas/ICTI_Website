// Contact section.
// 1. "Inquire" anywhere on the page carries the product or service name here: it shows as
//    "Asking about …" and goes into the email subject (or the form message, when the form is on).
// 2. The form: checks the fields, then sends them to Email.php without leaving the page.
//    It only runs when .contact-area has data-form="on"; without JavaScript it posts normally.
(function () {
  const area = document.querySelector(".contact-area");
  if (!area) {
    return;
  }

  const supportEmail = "support@icontroltech.com";
  const form = document.getElementById("contactForm");
  const formOn = area.dataset.form === "on";
  const topicBox = document.getElementById("inquiry-topic");
  const topicName = document.getElementById("inquiry-topic-name");
  const projectRoute = area.querySelector(".route-project");
  const clean = (text) => text.trim().replace(/\s+/g, " ");

  function mailto(subject, body) {
    return "mailto:" + supportEmail + "?subject=" + encodeURIComponent(subject) +
      (body ? "&body=" + encodeURIComponent(body) : "");
  }

  // The same prompts as "What to include", so the email arrives with what an engineer needs
  const prompts = "\n\nSite or facility:\nSystem and model numbers:\nWork needed:\nTimeline:\n";

  function setTopic(topic) {
    if (topic) {
      topicName.textContent = topic;
      topicBox.hidden = false;
      projectRoute.href = mailto("Inquiry: " + topic, "I'd like to ask about " + topic + "." + prompts);
      if (formOn && form && !form.elements.message.value.trim()) {
        form.elements.type.value = "Inquiry";
        form.elements.message.value = "I'd like to ask about " + topic + ".\n\n";
      }
    } else {
      topicBox.hidden = true;
      topicName.textContent = "";
      projectRoute.href = mailto("New project inquiry", prompts);
    }
  }

  // Fallback for visitors without a mail app: copy the address. If the clipboard is
  // unavailable (older browsers, insecure pages), the address is selected instead.
  const copyButton = area.querySelector(".copy-address");
  const copyStatus = area.querySelector(".copy-status");
  const addressText = area.querySelector(".contact-address");
  if (copyButton && copyStatus && addressText) {
    let resetTimer;
    const say = (text) => {
      copyStatus.textContent = text;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { copyStatus.textContent = ""; }, 6000);
    };
    const selectAddress = () => {
      const range = document.createRange();
      range.selectNodeContents(addressText);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    };
    copyButton.addEventListener("click", () => {
      const value = copyButton.dataset.copy;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(
          () => say("Copied " + value + ". Paste it into your email."),
          () => { selectAddress(); say("The address is selected. Copy it with your keyboard or the menu."); }
        );
      } else {
        selectAddress();
        say("The address is selected. Copy it with your keyboard or the menu.");
      }
    });
  }

  // Service cards: each Inquire names its service (for screen readers and for the email)
  document.querySelectorAll(".service-card").forEach((card) => {
    const link = card.querySelector(".InqBtn");
    const title = card.querySelector("h3");
    if (!link || !title) {
      return;
    }
    const name = clean(title.textContent);
    const hidden = document.createElement("span");
    hidden.className = "visually-hidden";
    hidden.textContent = " about " + name;
    link.append(hidden);
    link.addEventListener("click", () => setTopic(name));
  });

  // Product popups announce their Inquire clicks with this event (see Products.Js)
  document.addEventListener("icti:inquire", (event) => setTopic(event.detail.topic));

  topicBox.querySelector(".topic-clear").addEventListener("click", () => {
    setTopic("");
    projectRoute.focus();
  });

  if (!formOn || !form) {
    return;
  }

  // ---- The form (only while switched on) ----
  const sendButton = form.querySelector(".contact-send");
  const status = form.querySelector(".form-status");
  const sendLabel = sendButton.textContent;
  let sending = false;

  // This script shows its own messages instead of the browser's validation bubbles
  form.noValidate = true;

  const messages = {
    name: { valueMissing: "Enter your name." },
    email: {
      valueMissing: "Enter your email address so we can reply.",
      typeMismatch: "Enter an email address like name@company.com."
    },
    message: {
      valueMissing: "Write your message.",
      tooShort: "Add a little more detail: at least 10 characters."
    }
  };

  function showFieldError(field, text) {
    const error = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", text ? "true" : "false");
    if (error) {
      error.textContent = text;
      error.hidden = !text;
    }
  }

  // Returns the first field with a problem, or null when everything is fine
  function validate() {
    let first = null;
    Object.keys(messages).forEach((name) => {
      const field = form.elements[name];
      const validity = field.validity;
      let text = "";
      if (!validity.valid) {
        const key = Object.keys(messages[name]).find((k) => validity[k]);
        text = key ? messages[name][key] : "Check this field.";
      }
      showFieldError(field, text);
      if (text && !first) {
        first = field;
      }
    });
    return first;
  }

  // Clear a field's error as soon as its value becomes valid
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (field.getAttribute("aria-invalid") === "true" && field.validity.valid) {
      showFieldError(field, "");
    }
  });

  // Status line under the form. Failures end with an email link that carries the
  // visitor's message, so nothing they typed is lost.
  function setStatus(kind, text, offerEmail) {
    status.className = "form-status" + (kind ? " is-" + kind : "");
    status.textContent = text;
    if (offerEmail) {
      const link = document.createElement("a");
      link.href = mailto("Website " + form.elements.type.value.toLowerCase(), form.elements.message.value);
      link.textContent = supportEmail;
      status.append(" ", link, ".");
    }
  }

  function setSending(on) {
    sending = on;
    sendButton.disabled = on;
    sendButton.textContent = on ? "Sending…" : sendLabel;
    form.toggleAttribute("aria-busy", on);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) {
      return;
    }

    const firstProblem = validate();
    if (firstProblem) {
      setStatus("error", "Please fix the highlighted fields.");
      firstProblem.focus();
      return;
    }

    setSending(true);
    setStatus("", "");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal
      });
      let data = {};
      try {
        data = await response.json();
      } catch (ignored) {
        // Not JSON: treated as a failure below
      }

      if (response.ok && data.ok) {
        form.reset();
        setTopic("");
        setStatus("success", data.message || "Message sent. Thank you, we'll be in touch.");
      } else if (response.status === 422 && data.errors) {
        let first = null;
        Object.keys(data.errors).forEach((name) => {
          const field = form.elements[name];
          if (field) {
            showFieldError(field, data.errors[name]);
            first = first || field;
          }
        });
        setStatus("error", "Please fix the highlighted fields.");
        if (first) {
          first.focus();
        }
      } else if (response.status === 429) {
        setStatus("error", "You've just sent a message. Please wait a minute before sending another, or email us at", true);
      } else {
        setStatus("error", "Your message couldn't be sent. Please try again, or email us at", true);
      }
    } catch (error) {
      const text = error.name === "AbortError"
        ? "The connection timed out and your message wasn't sent. Please try again, or email us at"
        : "Your message couldn't be sent. Check your connection and try again, or email us at";
      setStatus("error", text, true);
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  });
})();
