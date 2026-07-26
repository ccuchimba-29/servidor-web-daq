/**Este archivo hace el llamado a todos los módulos de 
 * JavaScript del software
 */
//importar todos los módulos

import {iniciarDatos} from "../modules/datos_iniciales.js";
import { graficaLimpia_1 } from "../modules/grafica_principal.js";
import { iniciarGrafica_1 } from "../modules/grafica_principal.js";
import { detenerGrafica_1 } from "../modules/grafica_principal.js";
import { reiniciarGrafica_1 } from "../modules/grafica_principal.js";
import { iniciarReloj } from "../modules/datos_iniciales.js";
import { cambiarAInput } from "../modules/cambiarNombregrafica.js";
import { nombreArchivoADescargar } from "../modules/cambiarNombregrafica.js";
import { descargarArchivoComoCSV, descargarArchivoComoTXT, miArreglodeObjetos } from "../modules/archivoCSV.js";

//importaciones nuevas de trabajo con objetos

import historyPanel from "./historyPanel.js";
import mainChart from "./chartManager.js"
import currentCapture from "./currentTest.js";
import dbManager from "../firebase/dbManager.js";
import datosRandom from "../modules/datos_aleatorios.js";
import exportManager from "./exportManager.js";

//Declaracion de variables
//Estas variables contienen la información de los botones iniciar, detener y reiniciar
var bandera_iniciar = 0;
var bandera_detener = 0;
var bandera_reiniciar = 0;
var banderaNombreGrafica = 0;

let BotonDB = document.querySelector("#btn_db"); 

//document.getElementById("nombreGrafica").addEventListener("dblclick", cambiarAInput);
document.getElementById("btn_CSV").onclick =  descargarCSV;
document.getElementById("btn_TXT").onclick =  descargarTXT;
document.getElementById("btn_volver_pagina_web").onclick = confirmacionDeSalir;


/**
 * Inicialización del software
 */
iniciarReloj();
iniciarDatos();

var interval_1_ID;
var interval_2_ID;

graficaLimpia_1();
dbManager.initilizeDatabase();

//============Dispositivo=====================//

/**Dispositivo */
/** boton Iniciar: aparece el formulario de 
 * datos de la prueba.
 * Boton confirmar: inicia captura de datos desde el esp
 * envia a firebas, grafica en tiempo real
 * */

const startButton = document.getElementById("btn_iniciar");
const modal = document.getElementById("modal_captura");
const cancelButton = document.getElementById("btn_cancelar");
const confirmButton = document.getElementById("btn_confirmar");

startButton.addEventListener("click",()=>{
    modal.classList.remove("modal_oculto");
    modal.classList.add("modal_visible");
});

cancelButton.addEventListener("click",()=>{
    modal.classList.remove("modal_visible");
    modal.classList.add("modal_oculto");
});
/*
confirmButton.addEventListener("click",()=>{

    let operatorName = document.getElementById("nombre_operador").value;
    let testName = document.getElementById("nombre_prueba").value;
    let testNotes = document.getElementById("observaciones").value;

    currentCapture.operator = operatorName;
    currentCapture.testName = testName;
    currentCapture.testNotes = testNotes;

    console.log(currentCapture.operator);
    console.log(currentCapture.testName);
    console.log(currentCapture.testNotes);


    modal.classList.remove("modal_visible");
    modal.classList.add("modal_oculto");

    mainChart.setTitle(currentCapture.testName);

    const dataInfo = {
        device_code: "DD2",
        operator_name: operatorName,
        start_date: Date.now(),
        test_name: testName,
        test_notes: testNotes
    }

    if(bandera_iniciar == 0){
        dbManager.configureNewRegister(dataInfo);
        interval_1_ID = window.setInterval(startDataCapture,1000);
    }
    bandera_iniciar = 1;
    bandera_detener = 0;
});
*/

confirmButton.addEventListener("click", () => {

    const operatorInput = document.getElementById("nombre_operador");
    const testInput = document.getElementById("nombre_prueba");
    const notesInput = document.getElementById("observaciones");

    if (!operatorInput.reportValidity()) return;
    if (!testInput.reportValidity()) return;

    const operatorName = operatorInput.value.trim();
    const testName = testInput.value.trim();
    const testNotes = notesInput.value.trim();

    currentCapture.operator = operatorName;
    currentCapture.testName = testName;
    currentCapture.testNotes = testNotes;

    modal.classList.remove("modal_visible");
    modal.classList.add("modal_oculto");

    mainChart.setTitle(currentCapture.testName);

    const dataInfo = {
        device_code: "DD2",
        operator_name: operatorName,
        start_date: Date.now(),
        test_name: testName,
        test_notes: testNotes
    };

    if (bandera_iniciar === 0) {
        dbManager.configureNewRegister(dataInfo);
        interval_1_ID = window.setInterval(startDataCapture, 1000);
    }

    bandera_iniciar = 1;
    bandera_detener = 0;
});

/** boton detener: detiene momentaneamente la captura y grafica.
 **/
const stopButton = document.getElementById("btn_detener");

stopButton.addEventListener("click", ()=>{
    detenerGrafica_1();
    clearInterval(interval_1_ID);
    bandera_iniciar = 0;
    bandera_detener = 1;
});

/** boton reiniciar: Deja de recibir datos del esp, limpia la grafica.
**/
const restartButton = document.getElementById("btn_reiniciar");

restartButton.addEventListener("click", ()=>{
    
    if(bandera_detener == 1){
        clearInterval(interval_1_ID);
        reiniciarGrafica_1();
        graficaLimpia_1();
        iniciarDatos();
        bandera_iniciar = 0;
        bandera_detener = 0;
    }else{
        alert("¡Detenga la adquisición de datos!")
    }

    //dbManager.sendConfigData();
    dbManager.dbConfig.active_record = false;
    dbManager.updateConfig();

});

/**
 * Funciones para manejo de "dispositivo"
 */
export function startDataCapture(){
    var randomValues = datosRandom();  
    iniciarGrafica_1(randomValues);
    dbManager.addData(randomValues);
}

//============Guardar=====================//
/**Guardar */
//**Guardar como  */

function descargarCSV(){
    if(miArreglodeObjetos.length != 0){
        if(bandera_detener == 1 ){
            descargarArchivoComoCSV(nombreArchivoADescargar); 
        }else{
            
            alert("¡Detenga la adquisición de datos!");
        }
    }else{
        alert("¡No hay datos que descargar!"); 
    }
}

function descargarTXT(){
    if(miArreglodeObjetos.length != 0){
        if(bandera_detener == 1 ){
            descargarArchivoComoTXT(nombreArchivoADescargar); 
            
        }else{
            alert("¡Detenga la adquisición de datos!");
        }
    }else{
        alert("¡No hay datos que descargar!"); 
    }
}

function confirmacionDeSalir(){
        if(confirm("¿Seguro que desea salir?")){
            window.location.href = "../../public/index.html"
        }
}

//========Historial==========//
/* Manejo de bloque de historial 
 * */

historyPanel.initialize();

const btnHistorial = document.getElementById("btn_historial");

btnHistorial.addEventListener("click",()=>{
    historyPanel.open();
});


//========eventos==========//
/* manejo de eventos relacionados a la pagina web 
 * */


document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        document.getElementById("modal_password")
            .classList.replace("modal_oculto", "modal_visible");
        document.getElementById("txt_password").focus();
    }
});

const PASSWORD = "reset";

document.getElementById("btn_aceptar_password").addEventListener("click", () => {

    const password = document.getElementById("txt_password").value;

    if (password === PASSWORD) {
        if(confirm("Está a punto de eliminar todos los datos ¿Desea continuar?")){    
            document.getElementById("modal_password")
                .classList.replace("modal_visible", "modal_oculto");
            dbManager.resetDatabase();
        }

    } else {

        alert("Contraseña incorrecta");

    }

});

document.getElementById("btn_cancelar_password").addEventListener("click", () => {

    document.getElementById("modal_password")
        .classList.replace("modal_visible", "modal_oculto");

});

const testButton = document.getElementById("btn_prueba");

testButton.addEventListener("click",async ()=>{

    const initialData = [22,22,22,22,22,22,22,22,22,22,22,22];
    const dataInfo = {
        device_code: "DD2",
        operator_name: "ccuchimba",
        start_date: Date.now(),
        test_name: "Prueba 1",
        test_notes: "observaciones de prueba"
    }

    //dbManager.configureNewRegister(dataInfo);
    //dbManager.addData(initialData);
    const testData = await dbManager.readData("DR4");
    console.log(testData);
    exportManager.exportCSV("PruebaExport1", testData);
});