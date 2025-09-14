// Show popup
function openCard() {
  document.getElementById("overlay").style.display = "flex";
}

// Hide popup
function closeCard() {
  document.getElementById("overlay").style.display = "none";
}

// Helper: encode text for mailto body
function mailEncode(str) {
  return encodeURIComponent(str).replace(/%0A/g, '%0D%0A'); // ensure CRLF for line breaks
}

// Handle form submission
document.getElementById("wasteForm").addEventListener("submit", function(e) {
  e.preventDefault(); // prevent default reload

  const name = document.getElementById("fullname").value.trim();
  const dob = document.getElementById("dob").value;
  const solution = document.getElementById("solution").value.trim();

  if (!name || !dob || !solution) {
    alert("⚠️ Please fill in all fields before submitting.");
    return;
  }

  // Replace with your own email address
  const toEmail = "hps2007.singh@gmail.com";

  const subject = `New Waste Solution Submission — ${name}`;
  const bodyLines = [
    `Name: ${name}`,
    `Date of Birth: ${dob}`,
    `---`,
    "Solution:",
    solution,
    `---`,
    `Submitted on: ${new Date().toLocaleString()}`
  ];

  const body = bodyLines.join("\n\n"); // readable spacing

  // Build mailto URI
  const mailto = `mailto:${toEmail}?subject=${mailEncode(subject)}&body=${mailEncode(body)}`;

  // Check length (mailto URIs can break if too long)
  if (mailto.length > 1600) {
    const fallbackText = `Your prepared email is too long to open automatically.\n\nPlease copy the text below and send it to ${toEmail}:\n\n${body}`;
    window.prompt("Email content (copy & send to " + toEmail + "):", fallbackText);

    // Reset form and close
    document.getElementById("wasteForm").reset();
    closeCard();
    return;
  }

  // Trigger mailto link safely
  const a = document.createElement("a");
  a.href = mailto;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  alert("✅ Your solution has been recorded.");

  // Reset form & close popup
  document.getElementById("wasteForm").reset();
  closeCard();
});


