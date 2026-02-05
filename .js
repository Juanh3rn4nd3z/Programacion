const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Temperatura de día: ", (dia) => {
  rl.question("Temperatura de tarde: ", (tarde) => {
    rl.question("Temperatura de noche: ", (noche) => {

      let promedio =
        (parseFloat(dia) + parseFloat(tarde) + parseFloat(noche)) / 3;

      console.log("El promedio es:", promedio);

      rl.close();
    });
  });
});