const device = {
    connectButton: null,
    disconnectButton: null,
    status: null,
    name: null,

    initializePanel() {
        this.connectButton = document.getElementById("btn_conectar");
        this.disconnectButton = document.getElementById("btn_desconectar");
        this.status = document.getElementById("estado_dispositivo");
        this.name = document.getElementById("nombre_dispositivo");

        this.connectButton.addEventListener("click", ()=>{
            console.log("oprimió conectar");
        });

        this.disconnectButton.addEventListener("click", ()=>{
            console.log("oprimió desconectar");
        });

    },


};
export default device;