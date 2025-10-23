function checkPassword() {
  const password = document.getElementById("password").value;
  const strength = document.getElementById("strength");
  const suggestions = document.getElementById("suggestions");

  let score = 0;
  suggestions.innerHTML = "";

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

  if (score <= 2) {
    strength.textContent = "Password Strength: WEAK ❌";
    strength.style.color = "red";
  } else if (score === 3 || score === 4) {
    strength.textContent = "Password Strength: MODERATE ⚠️";
    strength.style.color = "orange";
  } else {
    strength.textContent = "Password Strength: STRONG ✅";
    strength.style.color = "green";
  }

  // Suggestions
  if (password.length < 8)
    suggestions.innerHTML += "<li>Use at least 8 characters.</li>";
  if (!/[A-Z]/.test(password))
    suggestions.innerHTML += "<li>Add uppercase letters.</li>";
  if (!/[a-z]/.test(password))
    suggestions.innerHTML += "<li>Add lowercase letters.</li>";
  if (!/[0-9]/.test(password))
    suggestions.innerHTML += "<li>Include numbers.</li>";
  if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password))
    suggestions.innerHTML += "<li>Add special characters.</li>";
}
