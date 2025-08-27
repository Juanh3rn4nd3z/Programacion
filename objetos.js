// //const nombre = "Eli";
// //const edad = 20;
// //const altura = 1.65;


// //

// const persona = {
//     nombre : "Eli",
//     edad: 30,
//     altura: 1.50
// }
// console.log(persona)

// //Acceder alas propiedades del objeto
// //Acceso por punto
// console.log (persona.nombre);
// //Acceder alas propiedades por corchete
// console.log(persona['edad']);

// //Agregamos mas propiedades al objeto
// persona.imagen = "imagen.jpg";
// persona.profesion = "ING"
// console.log(persona);

// //Elimando propiedades del objeto
// delete persona.altura;
// console.log(persona);

// //Modificamos el valor de una propiedad o llave
// persona.nombre = "Vicente"
// console.log(persona);

// //Asignando el valor de un objeto a una variable 
// const nom = persona.nombre
// console.log(nom);

// //Destructuring
// const {nombre, edad} = persona;
// console.log(nombre);
// console.log(edad);




//Declara un objeto animal, con las propiedades raza, tamaño y color muestra el objeto en consola y luego imprime cada propiedad por separado. 

const animal= {
    raza: "Pitbull",
    tamaño: "Grande",
    color: "Negro",
}

console.log(animal);

//Al objeto animal agrega una nueva propiedad (la que desees) imprímela en consola y luego elimina la propiedad raza.
 animal.edad = "19 meses"
console.log (animal);
 
//Crea un objeto usuario con las propiedades usuario, email y rol, usa destructuring para crear variables con esas propiedades y mostrarlas en consola

const usuario = {
    usuario: "Juan",
    emaiL: "jh3775843@gmail.com",
    rol: "Cura"
}

console.log(usuario)