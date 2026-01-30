const frutas = [
["Aguacate", 1.00, "aguacate.jpeg"],
["Ciruela verde", 3.00, "ciruelaverde.jpeg"],
["Ciruela madura", 2.50, "ciruelamadura.jpeg"],
["Naranja", 2.0, "naranja.jpeg"],
["Mango verde", 1.50, "mangoverde.jpeg"],
["Melón", 1.00, "melon.jpeg"],
["Mandarina", 1.50, "mandarina.jpeg"],
["Mango maduro", 2.0, "mangomaduro.jpeg"],
];

const LIBRA_KILO = 2.20462;
let carrito = [];

const lista = document.getElementById("listaProductos");
const carritoLista = document.getElementById("carritoLista");
const totalSpan = document.getElementById("total");

frutas.forEach((f,i)=>{
const img = f[2] ? f[2] : "https://source.unsplash.com/100x100/?fruit";

lista.innerHTML += `
<div class="card">
<img src="${img}">
<h4>${f[0]}</h4>
<div class="price" id="precio${i}">$${f[1].toFixed(2)} / libra</div>
<select id="unidad${i}" onchange="cambiar(${i})">
<option value="libra">Libra</option>
<option value="kilo">Kilo</option>
</select>
<button onclick="agregar(${i})">Agregar</button>
</div>`;
});

function cambiar(i){
const u = document.getElementById("unidad"+i).value;
let p = frutas[i][1];
if(u==="kilo") p *= LIBRA_KILO;
document.getElementById("precio"+i).innerText = `$${p.toFixed(2)} / ${u}`;
}

function agregar(i){
const u = document.getElementById("unidad"+i).value;
let p = frutas[i][1];
if(u==="kilo") p *= LIBRA_KILO;
carrito.push({n:frutas[i][0], u, p});
render();
}

function render(){
carritoLista.innerHTML="";
let total=0;
carrito.forEach((c,i)=>{
total+=c.p;
carritoLista.innerHTML+=`
<li>${c.u} de ${c.n} $${c.p.toFixed(2)}
<button onclick="eliminar(${i})">×</button></li>`;
});
totalSpan.innerText=total.toFixed(2);
}

function eliminar(i){
carrito.splice(i,1);
render();
}

function enviarPedido(){
const nombre=document.getElementById("nombre").value.trim();
if(!nombre||!carrito.length){
alert("Complete el pedido");
return;
}
let msg=`Pedido de ${nombre}%0A%0A`;
carrito.forEach(c=>{
msg+=`${c.u} de ${c.n} - $${c.p.toFixed(2)}%0A`;
});
msg+=`%0ATotal: $${totalSpan.innerText}`;
window.open(`https://wa.me/593980243568?text=${msg}`,"_blank");
}

function mostrarInicio() {
    document.getElementById('inicio').style.display = 'block';
    document.getElementById('sobre').style.display = 'none';
    document.getElementById('autores-seccion').style.display = 'none';
}

function mostrarSobre() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('sobre').style.display = 'block';
    document.getElementById('autores-seccion').style.display = 'none';
}

function mostrarAutores() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('sobre').style.display = 'none';
    document.getElementById('autores-seccion').style.display = 'block';
}