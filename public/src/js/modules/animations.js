
const statusAnimation = {
    timer: null,
    dots: 0,

    start(element, message = "Conectando") {

        // Evitar animaciones duplicadas
        this.stop();
        this.dots = 0;
        this.timer = setInterval(() => {
            this.dots = (this.dots + 1) % 4;
            element.textContent = message + ".".repeat(this.dots);
        }, 500);

    },

    stop() {
        if (this.timer !== null) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
};

export default statusAnimation;
