const fs = require('fs');
const path = require('path');

// definir ruta de la carpeta data
const carpeta = path.join(__dirname, 'data');

// process.argv capturar argumentos escritos en consola
const comando = process.argv[2]; //Eel comando que use para hacer lo que quiera hacer 
const nombre = process.argv[3]; //Es el nombre del archivo.
const contenido = process.argv.slice(4).join(' '); //Esto permite que el poema tenga muchas palabras.   slice separa y join une todo


// lista poemas
if (comando === 'listar') {

  try {

    const archivos = fs.readdirSync(carpeta);
    if (archivos.length === 0) {
      console.log('no hay poemas guardados');
      return;
    }

    archivos.forEach(archivo => {    //cree un ciclo

      const ruta = path.join(carpeta, archivo); //entra a la carpeta y al archivo
      const texto = fs.readFileSync(ruta, 'utf8');  //lee el contenido del archivo

      console.log('archivo:', archivo);
      console.log(texto);
    });

  } catch (error) {
    console.error("error al escribir el nombre del archivo",error)
  }
}


// agregar poema
else if (comando === 'agregar') {

  if (!nombre || !contenido) {
    console.log('debes escribir nombre y contenido');
    return;
  }

  try {

    const ruta = path.join(carpeta, nombre + '.txt');  //busca la ruta de la carpeta que es data , el nombre y + txt

    if (fs.existsSync(ruta)) {
      console.log('el poema ya existe'); //pa no poner poemas repetidos
      return;
    }

    fs.writeFileSync(ruta, contenido);
    console.log('poema agregado correctamente');  // crea el archivo

  } catch (error) {
  console.error('error al agregar el poema');
}
}


// eliminar poema
else if (comando === 'eliminar') {

  if (!nombre) {
    console.log('debes escribir el nombre del poema');
    return;
  }

  try {

    const ruta = path.join(carpeta, nombre + '.txt');

    if (!fs.existsSync(ruta)) {
      console.log('Este poema no esta aca');  // verifica si el archivo esta
      return;
    }

    fs.unlinkSync(ruta); //unlinksync elimina el archivo 
    console.log('poema eliminado correctamente');

  } catch (error) {
    console.error('error al eliminar el poema',error);
  }
}

//por si ponen mal los comandos
else {
  console.log('comandos disponibles:');
  console.log('node poemas.js listar');
  console.log('node poemas.js agregar nombre "contenido"');
  console.log('node poemas.js eliminar nombre');
}