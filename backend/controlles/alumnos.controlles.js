import { TablaAlumnos } from "../models/alumnos.models.js";

TablaAlumnos.create({
    nombre: "brenda",
    calificacion: 5, 
    material:"matematics"

})

export const test = () =< {console.log("Si si esta llamando al controlador correctamente")}
