
import device from "../daq/deviceManager.js";
import statusAnimation from "../modules/animations.js";

const websocket = {
    server: null,

    status: null,
    name: null,
    data: [],
    data2: [],

    // Control de reconexión
    reconnectTimer: null,
    reconnectAttempts: 0,
    maxReconnectDelay: 30000,
    manualClose: false,
    maxReconnectAttempts: 6,

    //==================================================
    // Inicializar conexión
    //==================================================

    init() {

        // Evitar conexiones duplicadas
        if (
            this.server &&
            (this.server.readyState === WebSocket.OPEN ||
             this.server.readyState === WebSocket.CONNECTING)
        ) {
            return;
        }

        this.manualClose = false;
        this.reconnectAttempts = 0;

        this.connect();
    },

    //==================================================
    // Crear conexión WebSocket
    //==================================================

    connect() {
        if (this.manualClose) return;
        console.log("Intentando conectar al ESP32...");

        statusAnimation.start(device.status);
        //device.status.textContent = "Conectando...";

        this.server = new WebSocket("ws://esp32-daq.local:81");

        this.server.onopen = () => {
            statusAnimation.stop();
            console.log("Conectado al ESP32");
            // Reiniciar contador de intentos
            this.reconnectAttempts = 0;
            device.status.textContent = "Conectado";
        };

        this.server.onclose = () => {
            console.log("Conexión WebSocket cerrada");
            statusAnimation.stop();
            this.scheduleReconnect();
        };

        this.server.onerror = (error) => {
            console.error("Error en WebSocket:", error);

            // Normalmente onclose se ejecuta después de onerror.
            // La reconexión se gestiona desde onclose.
        };

        this.server.onmessage = (event) => {
            const messageEsp = event.data;

            try {
                const messageJson = JSON.parse(messageEsp);

                if (messageJson.type === "temperature") {
                    this.data = messageJson.temperatures.map(
                        temp => Number(Number(temp).toFixed(1))
                    );
                    
                    const original = this.data;

                    this.data[0] = original[0]-0.2;
                    this.data[1] = original[1]-0.2;
                    this.data[2] = original[2];
                    this.data[3] = original[3];
                    this.data[4] = original[4]-0.4;
                    this.data[5] = original[5]-0.4;
                    this.data[6] = original[6];
                    this.data[7] = original[7];
                    this.data[8] = original[10];
                    this.data[9] = 0;
                    this.data[10] = 0;
                    this.data[11] = 0;

                    this.data = this.data.map(value => Number(value.toFixed(2)));

                    

                    this.name = messageJson.device;
                    device.status.textContent = "Conectado";
                    device.name.textContent = this.name;
                }

            } catch (error) {

                console.warn("Mensaje recibido no es JSON:", messageEsp);

            }

            console.log(messageEsp);
            console.log(this.data);
        };
    },

    //==================================================
    // Programar reconexión automática
    //==================================================

    scheduleReconnect() {

        if (this.manualClose) return;

        if (this.reconnectTimer) return;

        // Verificar máximo de intentos
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {

            console.log("Se alcanzó el máximo de intentos de reconexión.");

            device.status.textContent = "Sin conexión";

            return;
        }

        this.reconnectAttempts++;

        const delay = Math.min(
            1000 * Math.pow(2, this.reconnectAttempts - 1),
            this.maxReconnectDelay
        );

        console.log(
            `Reconexión ${this.reconnectAttempts}/${this.maxReconnectAttempts} en ${delay / 1000} segundos`
        );

        device.status.textContent = `Reconectando`;

        this.reconnectTimer = setTimeout(() => {

            this.reconnectTimer = null;

            this.connect();

        }, delay);

    },
    //==================================================
    // Cerrar conexión manualmente
    //==================================================

    close() {
        statusAnimation.stop();

        this.manualClose = true;

        // Cancelar reconexión pendiente
        if (this.reconnectTimer) {

            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }

        if (this.server) {

            this.server.close();
            this.server = null;
        }

        device.status.textContent = "Desconectado";

        console.log("Desconexión solicitada por el usuario");
    },

    //==================================================
    // Obtener datos
    //==================================================

    getMessage() {
        return this.data;
    }

};

export default websocket;
