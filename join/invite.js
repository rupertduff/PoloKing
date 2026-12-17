const codes = new URLSearchParams(window.location.search).getAll("code");
const rawCode = codes.length === 1 ? codes[0].trim() : "";
if (/^[a-zA-Z0-9]{4,16}$/.test(rawCode)) {
  const code = rawCode.toUpperCase();
  const codeLabel = document.getElementById("invite-code");
  const openInvite = document.getElementById("open-invite");

  codeLabel.querySelector("strong").textContent = code;
  codeLabel.hidden = false;
  openInvite.href = "poloking://join?code=" + encodeURIComponent(code);
  openInvite.hidden = false;
}
