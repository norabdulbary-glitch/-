// تفاعلات منصة درع الوعي السيبراني
document.addEventListener("DOMContentLoaded", () => {
    // بطاقات الاختبار: إظهار الإجابة وإخفاؤها بالنقر أو بلوحة المفاتيح.
    document.querySelectorAll(".quiz-card").forEach((card) => {
        const reveal = () => {
            const isRevealed = card.classList.toggle("is-revealed");
            card.setAttribute("aria-pressed", String(isRevealed));
            const answer = card.querySelector(".answer");
            if (answer) answer.setAttribute("aria-hidden", String(!isRevealed));
        };

        card.addEventListener("click", (event) => {
            if (event.target.closest("button")) {
                event.stopPropagation();
            }
            reveal();
        });

        card.addEventListener("keydown", (event) => {
            if ((event.key === "Enter" || event.key === " ") && event.target === card) {
                event.preventDefault();
                reveal();
            }
        });

        card.querySelectorAll("button").forEach((button) => {
            button.addEventListener("click", (event) => {
                event.stopPropagation();
                reveal();
            });
        });
    });