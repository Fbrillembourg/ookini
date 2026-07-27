function calcularprecio(precio,cantidad) {
    const total = precio * cantidad;
    return total 
}

console.log (calcularprecio(2,2))



function valorador (costo,cuantas) {
    const totales = costo*cuantas;
    return totales
}

console.log (valorador(5,7))



function detector (visitas) {
    if (visitas <= 2){
        console.log ("Muchas gracias, agendamos su reserva")
    }
    else {
        console.log ("Usted esta queriendo romper la ley")
    }      
}

console.log (detector(5))


function saludar(nombre) {
    console.log("Hola " + nombre);
}

saludar("Francisco")


function nombredefuncion(parametro1,parametro2){
	variable = parametro1 * parametro2;
	return variable;
}


console.log (nombredefuncion(6,9))