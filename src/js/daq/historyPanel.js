import dbManager from "../firebase/dbManager.js";

const historyPanel = {
    panel: null,
    button: null,

    toggle() {
        const hidden = this.panel.classList.toggle("oculto");

        this.button.textContent = hidden
            ? "Abrir historial"
            : "Cerrar historial";
    },

    initialize() {
        this.panel = document.getElementById("panel_historial");
        this.button = document.getElementById("btn_historial");
    },

    
    async writeHistoryInfo(){
        const dataInfo = await dbManager.readInfo();
        Object.keys(dataInfo).forEach(recordCode =>{
            const register = dataInfo[recordCode];
            //console.log(recordCode);
            //console.log(register.operator_name);
            //console.log(register.test_name);
        });

        const tbody = document.getElementById("contenido_historial");
        tbody.innerHTML = "";

        Object.keys(dataInfo).forEach(codigo => {

            const registro = dataInfo[codigo];
            const fecha = new Date(registro.start_date);
            tbody.innerHTML += `
                <tr>
                    <td>${codigo}</td>
                    <td>${fecha.toLocaleDateString("es-CO")}</td>
                    <td>${registro.test_name}</td>
                    <td>${registro.operator_name}</td>
                    <td>
                        <button class="btn_csv" 
                        data-id="${codigo}"
                        data-test-name = ${registro.test_name}">
                            Descargar
                        </button>
                    </td>
                </tr>
            `;
        });
    }


    
    
};

export default historyPanel;