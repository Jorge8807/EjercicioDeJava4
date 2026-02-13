function ajustarAlturaTextarea() {
    var textarea = document.getElementById("textareaResultados");
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
}

function distribuirPresupuesto() {
    var ppto = Number(document.getElementById("cajaPpto").value);
    var noMeses = Number(document.getElementById("cajaNoMeses").value);
    var text = "";
    var acumulado = 0;

    if (!Number.isFinite(ppto) || !Number.isInteger(noMeses) || ppto <= 0 || noMeses <= 0) {
        document.getElementById("textareaResultados").value = "Ingresa un presupuesto mayor a 0 y un número de meses entero mayor a 0.";
        ajustarAlturaTextarea();
        return;
    }

    var base = Math.floor((ppto / noMeses) * 100) / 100;

    for (var i = 1; i < noMeses + 1; i++) {
        var mensual = i === noMeses ? Number((ppto - acumulado).toFixed(2)) : base;
        acumulado = Number((acumulado + mensual).toFixed(2));
        text = text + "Mes " + i + " Presupuesto Mensual: $" + mensual.toFixed(2) + " Presupuesto Acumulado: $" + acumulado.toFixed(2) + "\n";
    }

    text = text + "Total distribuido: $" + acumulado.toFixed(2);
    document.getElementById("textareaResultados").value = text;
    ajustarAlturaTextarea();
}

function limpiarResultados() {
    document.getElementById("textareaResultados").value = "";
    ajustarAlturaTextarea();
}

document.getElementById("cajaPpto").addEventListener("input", limpiarResultados);
document.getElementById("cajaNoMeses").addEventListener("input", limpiarResultados);

document.getElementById("btnDistribuir").addEventListener("click", distribuirPresupuesto);
ajustarAlturaTextarea();
