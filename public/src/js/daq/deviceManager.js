import websocket from "../websocket/socketManager.js";

const device = {
    connectButton: null,
    disconnectButton: null,
    statusButton: null,
    status: null,
    name: null,


    initializePanel() {

        this.connectButton = document.getElementById("btn_conectar");
        this.disconnectButton = document.getElementById("btn_desconectar");
        this.status = document.getElementById("estado_dispositivo");
        this.name = document.getElementById("nombre_dispositivo");

        this.statusButton = 0;

        this.connectButton.addEventListener("click", () => {

            this.statusButton = 1;

            websocket.init();

        });

        this.disconnectButton.addEventListener("click", () => {

            this.statusButton = 0;

            websocket.close();

        });

    },

    updatePanel(){
        this.status.textContent = device.status;
    }


};

export default device;