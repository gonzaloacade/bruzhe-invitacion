const envelope = document.getElementById("openEnvelope");
const invitation = document.getElementById("invitation");
const instruction = document.getElementById("instruction");
const closeButton = document.getElementById("closeInvitation");

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  envelope.setAttribute("aria-expanded", "true");
  instruction.textContent = "¡El tesoro de Bruzhe está por descubrirse!";
  window.setTimeout(() => {
    invitation.classList.add("show");
    invitation.setAttribute("aria-hidden", "false");
    invitation.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 650);
});

closeButton.addEventListener("click", () => {
  invitation.classList.remove("show");
  invitation.setAttribute("aria-hidden", "true");
  envelope.classList.remove("open");
  envelope.setAttribute("aria-expanded", "false");
  instruction.textContent = "Tocá el sobre para descubrir el tesoro";
  document.querySelector(".scene").scrollIntoView({ behavior: "smooth" });
});
