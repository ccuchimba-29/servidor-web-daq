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

        const tbody = document.getElementById("contenido_historial");
        
        tbody.addEventListener("click", async (event) => {
            const btn = event.target.closest(".btn_ocultar");
            if (!btn) return;
            const recordCode = btn.dataset.id;
            const confirmar = confirm(
                `¿Deseas eliminar el registro ${recordCode}? 
Esta acción no se puede deshacer. `
            );
            if (!confirmar) return;
            try {
                await dbManager.hideRecord(recordCode);
                await this.writeHistoryInfo();
                console.log(`Registro ${recordCode} ocultado`);
            } catch (error) {
                console.error("Error al eliminar el registro:", error);
                alert("No fue posible eliminar el registro.");
            }
        });
    },

    
    async writeHistoryInfo() {

        const dataInfo = await dbManager.readInfo();

        const tbody = document.getElementById("contenido_historial");
        tbody.innerHTML = "";

        Object.keys(dataInfo).forEach(codigo => {

            const registro = dataInfo[codigo];

            if (registro.visible === false) return;

            const fecha = new Date(registro.start_date);

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${codigo}</td>
                <td>${fecha.toLocaleDateString("es-CO")}</td>
                <td>${registro.test_name ?? ""}</td>
                <td>${registro.operator_name ?? ""}</td>

                <td>
                    <button class="btn_csv"
                        data-id="${codigo}"
                        data-test-name="${registro.test_name ?? ""}">
                        Descargar
                    </button>
                </td>

                <td>
                    <button class="btn_ocultar"
                        data-id="${codigo}">
                        Eliminar
                    </button>
                </td>
            `;

            tbody.appendChild(fila);
        });
    }
    
};

export default historyPanel;