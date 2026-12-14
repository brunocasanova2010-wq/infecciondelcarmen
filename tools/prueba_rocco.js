/* Bruno: pruebas de la decision que puede costarle la vida a Rocco. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const base = path.join(__dirname, '..');
const ctx = vm.createContext({ console });
['reglas.js','datos.js','variables.js','finales.js'].forEach(n => vm.runInContext(fs.readFileSync(path.join(base,'webapp','js',n),'utf8'),ctx));
const ejecutar = s => vm.runInContext(s,ctx);
let ok = 0;
function prueba(nombre, codigo) {
  if (!ejecutar(codigo)) throw new Error(nombre);
  console.log('[OK] '+nombre); ok++;
}
prueba('Rocco empieza vivo y aliado', 'reiniciarEstado(); estado.perro && estado.perroAliado && !estado.perroMuerto');
prueba('La decision de perderlo es elegible', 'opcionDisponible(ESCENAS.PATIO.opciones[0])');
prueba('Soltarlo registra una muerte real', 'aplicarEfectos(ESCENAS.PATIO.opciones[0].efectos, ESCENAS.PATIO.opciones[0].set); estado.perroMuerto && !estado.perro && !estado.perroAliado');
prueba('Su perdida descuenta 25 de moral', 'estado.moral === 25');
prueba('Sin perro el siguiente golpe no tiene descuento', 'const antes = estado.salud; aplicarEfectos({salud:-20},null); antes - estado.salud === 20');
prueba('El atajo de Rocco queda bloqueado', '!opcionDisponible(ESCENAS.OFICINA.opciones[1])');
prueba('Los tres finales recuerdan su muerte', "['A','B','C'].every(k => textoFinal(k,estado).cuerpo.includes('Rocco murió'))");
prueba('No puede resucitar dentro de la misma partida', 'aplicarEfectos({}, {perro:true,perroAliado:true}); !estado.perro && !estado.perroAliado');
prueba('Reiniciar restaura a Rocco', 'reiniciarEstado(); estado.perro && estado.perroAliado && !estado.perroMuerto');
prueba('Las otras tres elecciones del patio lo conservan', 'ESCENAS.PATIO.opciones.slice(1).every(o => {reiniciarEstado(); aplicarEfectos(o.efectos,o.set); return estado.perro && !estado.perroMuerto;})');
prueba('Se conservan 12 lugares y 48 opciones', 'Object.keys(ESCENAS).length === 12 && Object.values(ESCENAS).every(e => e.opciones.length === 4)');
console.log('\n'+ok+' OK, 0 fallaron');
fs.writeFileSync(path.join(__dirname,'resultado_rocco.json'), JSON.stringify({ok,fallos:[]},null,2));
