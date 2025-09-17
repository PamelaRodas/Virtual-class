const productos = [
    { nombre: 'Mouse', precio: 25, stock: 5 },
    { nombre: 'Monitor', precio: 300, stock: 3 },
    { nombre: 'Laptop', precio: 1200, stock: 10 },
    { nombre: 'Audifonos', precio: 80, stock: 0 }
];


const mayores100 = productos.filter(producto => producto.precio > 100);


const menores20 = productos.filter(producto => producto.precio <= 20);


const listaMayores = document.getElementById("mayores100");
mayores100.forEach(p => {
    listaMayores.innerHTML += `<li>${p.nombre} - $${p.precio}</li>`;
});

const listaMenores = document.getElementById("menores20");
menores20.forEach(p => {
    listaMenores.innerHTML += `<li>${p.nombre} - $${p.precio}</li>`;
});