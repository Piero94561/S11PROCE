
let motos = [];


function crearMoto(modelo, cilindrada, tipo, precio) {
    return {
        modelo,
        cilindrada,
        tipo,
        precio,
        categoria: function () {
            if (this.cilindrada >= 500) return "Alta cilindrada";
            else if (this.cilindrada >= 250) return "Media cilindrada";
            else return "Baja cilindrada";
        }
    };
}


document.getElementById("formMoto").addEventListener("submit", function (e) {
    e.preventDefault();


    let modelo = document.getElementById("modelo").value;
    let cilindrada = parseInt(document.getElementById("cilindrada").value);
    let tipo = document.getElementById("tipo").value;
    let precio = parseFloat(document.getElementById("precio").value);


    if (!modelo || cilindrada <= 0 || precio <= 0) {
        alert("Completa bien todos los campos.");
        return;
    }


    let nuevaMoto = crearMoto(modelo, cilindrada, tipo, precio);
    motos.push(nuevaMoto);
    mostrarMotos();
    this.reset();
});


function mostrarMotos() {
    let lista = document.getElementById("listaMotos");
    lista.innerHTML = "";


    motos.forEach((moto, index) => {
        let div = document.createElement("div");
        div.className = "moto-card";
        div.innerHTML = `
<strong>Modelo:</strong> ${moto.modelo}<br>
<strong>Cilindrada:</strong> ${moto.cilindrada} cc<br>
<strong>Tipo:</strong> ${moto.tipo}<br>
<strong>Precio:</strong> S/. ${moto.precio}<br>
<strong>Categoría:</strong> ${moto.categoria()}<br><br>
<button onclick="eliminarMoto(${index})">Eliminar</button>
`;
        lista.appendChild(div);
    });
}


function eliminarMoto(i) {
    if (confirm("¿Eliminar esta moto?")) {
        motos.splice(i, 1);
        mostrarMotos();
    }
}

