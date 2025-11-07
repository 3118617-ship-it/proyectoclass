 const express = require ("express");
 const cors = require ("cors");
 const mongoose = require ("mongoose");
 const axios = require ("axios");

 const app = express(); 
 app.use(cors());
 app.use(express.json());
 app.use(express.urlencoded({extended:true}));

const PORT = 5000;

app.listen(PORT,function(){console.log("CONECTADO AL PUERTO" + PORT);});

const bbdd = "app-futuro";
const url = "mongodb+srv://Juan4567jp:juan4567jk@cluster0.e9bkwgx.mongodb.net/"+bbdd+"?retryWrites=true&w=majority&appName=Cluster0";

const connection = mongoose.connect(url);

connection.then(function () {console.log("CONECTADO A LA BASE DE DATOS");
})
.catch(function (error) {
    console.log("Error en la conexion" + error);
});

require("./assets/models/mensajes.js");

const Mensajes = mongoose.model("mensajes")
 
app.post("/subir",function(req,res){

    const mensajes = req.body.mensajes;

    try {
        mensajes.create(mensajes);

        res.send({
              status:true,
            message:"mensajeEnviado"
        }
          
        )
    }

    catch {error} {
        res.send({
         status:false,
            message:"no se logro enviar el mensaje",
             error:error.message
            
    })
    
    }

});

app.get("/recibir", async function (req,res){

try {
    const mensajes =await Mensajes.findOne({});

    res.send({
        status: true,
        message: "Mensajes recibidos correctamente",
        datos:mensajes
    });
}

catch (error) {
    res.send({
        satus: false,
        Mensajes:"Error al enviar el mensaje",
        error:error.message
    }) 

}

});