import { sendConfigFbase,sendRecordFbase,sendDataFbase,readConfigFbase,
    updateFbase,deleteFbase
 } from "./firebase.js";

const dbManager ={

     defaultConfigDb: {
        config: {
            record_code: "DR1",
            total_records: 1,
            current_record: 1,
            active_record: false 
        },
        info: {
            device_code: "DD1",
            start_date: Date.now(),
            operator_name: "ccuchimba29",
            test_name: "Configuración inicial de la base de datos",
            test_notes: "Esta es la configuración inicial de la base de datos"
        },
        initialData : [22,22,22,22,22,22,22,22,22,22,22,22],
    },

    dbConfig: {
        active_record: true,
        current_record: 0,
        record_code: "",
        total_records: 0,
    } ,

    async initilizeDatabase(){
        let dataBaseConfig = await readConfigFbase();
        let total_records =  dataBaseConfig.total_records;
        
        this.dbConfig.active_record = true;
        this.dbConfig.current_record = total_records;
        this.dbConfig.record_code = "DR" + String(total_records);
        this.dbConfig.total_records = total_records;
    },
    
    async resetDatabase(){
        await deleteFbase();
        
        console.log("Config enviada");
        await sendConfigFbase(
            "config",
            this.defaultConfigDb.config
        );

        await sendRecordFbase(
            "info",
            "DR0",
            this.defaultConfigDb.info
        );

        await sendDataFbase(
            "data",
            "DR0",
            Date.now(),
            this.defaultConfigDb.initialData
        ); 
    },
    
    async configureNewRegister(dataInfo){
        //let total_records = this.dbConfig.total_records;
        let dataBaseConfig = await readConfigFbase();
        let total_records =  dataBaseConfig.total_records;
        total_records++;

        this.dbConfig.active_record = true;
        this.dbConfig.current_record = total_records;
        this.dbConfig.record_code = "DR" + String(total_records);
        this.dbConfig.total_records = total_records;

        this.updateConfig();

        await sendRecordFbase(
            "info",
            this.dbConfig.record_code,
            dataInfo
        );
        
        await sendDataFbase(
            "data",
            this.dbConfig.record_code,
            Date.now(),
            [0,0]
        );
    },

    async addRecord(data){
        let dataBaseConfig = await readConfigFbase();
        //let total_records =  dataBaseConfig.record_code;
        //console.log("record_code_addrecord: "+total_records);
        console.log(data);
        console.log("record_code:" + this.dbConfig.record_code);
        await sendRecordFbase(
            "info",
            this.dbConfig.record_code,
            data
        );
    },

    async addData(data){
        await sendDataFbase(
            "data",
            this.dbConfig.record_code,
            Date.now(),
            data);
    },

    async updateConfig(){
        await updateFbase(
            "config", 
            this.dbConfig
        )
    }
};

export default dbManager;