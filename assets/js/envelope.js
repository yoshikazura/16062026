document.addEventListener("DOMContentLoaded", () => {

    const envelopeWrap = document.getElementById("envelope-wrap");
    const envelope = document.querySelector(".envelope");

    if (!envelopeWrap) {
        console.error("Element #envelope-wrap tidak ditemukan");
        return;
    }

    envelopeWrap.addEventListener("click", () => {

        console.log("Envelope clicked");

        if (envelope) {
            envelope.classList.add("open");
        }

        envelopeWrap.classList.add("opened");
        envelopeWrap.style.cursor = "default";


             setTimeout(() => {
                // use centralized showSection so aria-hidden is set correctly
                if (window.showSection) {
                    window.showSection('section-letter');
                } else {
                    const letterSection = document.getElementById('section-letter');
                    if (letterSection) letterSection.classList.add('active');
                }

                // typewriter
                if (typeof window.startTypewriter === 'function') {
                    window.startTypewriter();
                }

                // lock button safely
                envelopeWrap.style.pointerEvents = 'none';
                envelopeWrap.setAttribute('aria-expanded', 'true');

             }, 1200);

    });

});