/* Examen de Adviento: cada pregunta se responde con su frecuencia (y se puede cambiar).
   Se guarda igual que en los demás exámenes («• Muchas veces: ¿…?», sin las de «Nunca»)
   para verlo en «Decir los pecados al confesor». */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll(".yc-adviento-pregunta"));
  var respuestas = {};

  function guardar() {
    var texto = items.map(function (li) {
      var q = li.getAttribute("data-pregunta"), v = respuestas[q];
      return v && v !== "Nunca" ? "• " + v + ": " + q : null;
    }).filter(Boolean).join("\n");
    localStorage.setItem("respuestasUsuario", texto);
    localStorage.removeItem("resultados");
    var hechas = Object.keys(respuestas).length;
    document.getElementById("contador").textContent = hechas + " de " + items.length + " respondidas";
  }

  items.forEach(function (li) {
    var botones = li.querySelectorAll("button");
    Array.prototype.forEach.call(botones, function (b) {
      b.addEventListener("click", function () {
        respuestas[li.getAttribute("data-pregunta")] = b.textContent;
        Array.prototype.forEach.call(botones, function (x) {
          x.classList.toggle("selected", x === b);
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        li.classList.add("respondida");
        guardar();
      });
    });
  });

  document.getElementById("voy-a-confesarme").addEventListener("click", function () {
    guardar();
    localStorage.setItem("textoAdicional", document.getElementById("textoAdicional").value.trim());
    localStorage.setItem("tiempoSinConfesarse",
      document.getElementById("tiempoNumero").value + " " + document.getElementById("tiempoUnidad").value);
  });

  guardar();
})();
