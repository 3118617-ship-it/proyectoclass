const mongoose = require("mongoose");

//const UsuarioSchema = new mongoose.Schema({
  //  cedula:String,
    //nombre:String,
    //apellido:String,
    //correo:String,
    //password:String,
//},{colection:"mensajes"});

const MensajesSchema = new mongoose.Schema({
    mensaje:String
},{colection:"mensajes"});

mongoose.model("mensajes",MensajesSchema)