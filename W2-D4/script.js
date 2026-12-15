function countTrips() {
    const count = document.querySelectorAll(".travel-card").length;
    const counterBox = document.getElementById("trip-counter");
    const badge = counterBox.querySelector("span");
    badge.textContent = `Viaggi presenti sulla pagina: ${count}`;
    counterBox.classList.remove("d-none");
}

function removeAllCards() {
    document.querySelectorAll(".travel-card").forEach((card) => {
        const col = card.closest('[class*="col-"]');
        if (col) {
            col.remove();
        } else {
            card.remove();
        }
    });
    countTrips();
}

const contactForm = document.getElementById("contactForm");
const contactModalEl = document.getElementById("contactModal");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Messaggio inviato!");
    this.reset();
    const modalInstance = bootstrap.Modal.getInstance(contactModalEl);
    if (modalInstance) {
        modalInstance.hide();
    }
});