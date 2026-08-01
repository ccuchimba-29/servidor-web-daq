import device from "../daq/deviceManager.js";

const websocket = {
    server:null,
    
    status: null,
    name:null,
    data:[],

    init(){
        this.server =  new WebSocket("ws://esp32-daq.local:81");
        this.server.onopen = () => {
            console.log("Conectado al ESP32");
            
        };
        
        this.server.onclose = () => {
            console.log("Desconectado");
            device.status.textContent = "Desconectado";
        };

        this.server.onmessage = (event) => {
            let messageEsp = event.data;
            let messageJson;

            if (typeof messageEsp === "string") {
                try {
                    messageJson = JSON.parse(messageEsp);
                    this.data = messageJson.temperatures;
                    this.name = messageJson.device;

                    device.status.textContent = "Conectado";
                    device.name.textContent = this.name;


                } catch (error) {
                }
            }
            
            console.log(messageEsp);
            console.log(messageJson);
            console.log(this.data);
            try{
                console.log("device: "+ messageJson.device);
            }catch{
                console.warn("device");
            };
            
        };
    },

    close(){
        this.server.close();
    },

    getMessage(){
        return this.data;
    }

};

export default websocket;