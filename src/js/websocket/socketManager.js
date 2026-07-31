const websocket = {
    server: new WebSocket("ws://esp32-daq.local:81"),

    data:[],

    init(){
        socket.onopen = () => {
            console.log("Conectado al ESP32");
        };
        
        socket.onclose = () => {
            console.log("Desconectado");
        };

        socket.onmessage = (event) => {
            let messageEsp = event.data;
            let messageJson;

            if (typeof messageEsp === "string") {
                try {
                    messageJson = JSON.parse(messageEsp);
                    this.data = messageJson.temperatures;
                } catch (error) {
                }
            }
            
            console.log(messageEsp);
            console.log(messageJson);
            console.log(this.data);
        };
    }

};

export default socket;