/* Examen de Adviento: una pregunta cada vez, con el epígrafe del apartado arriba.
   Al responder se desliza a la siguiente; al acabar un apartado, se pasa al siguiente.
   Las respuestas se guardan igual que en los demás exámenes («• Muchas veces: ¿…?»,
   sin las de «Nunca») para verlas en «Decir los pecados al confesor».
   Sin JavaScript, todas las preguntas quedan visibles en la página. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var todas = function (s, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(s)); };
  var caja = $("#adviento-preguntas");
  var items = todas(".yc-adviento-pregunta");
  var apartados = todas(".yc-adviento-apartado");
  var final = $("#adviento-final");
  var nav = $(".yc-adviento-nav");
  var progreso = $(".yc-adviento-progreso");
  var respuestas = {};
  var actual = -1;
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function guardar() {
    var texto = items.map(function (li) {
      var q = li.getAttribute("data-pregunta"), v = respuestas[q];
      return v && v !== "Nunca" ? "• " + v + ": " + q : null;
    }).filter(Boolean).join("\n");
    localStorage.setItem("respuestasUsuario", texto);
    localStorage.removeItem("resultados");
  }

  function marcar() {
    var hechas = Object.keys(respuestas).length;
    $("#contador").textContent = actual < items.length
      ? "Pregunta " + (actual + 1) + " de " + items.length + " · " + hechas + " respondidas"
      : hechas + " de " + items.length + " respondidas";
    progreso.querySelector("span").style.width = (Math.min(actual, items.length) / items.length * 100) + "%";
  }

  function animar(el, clase) {
    if (quieto) return;
    el.classList.remove("entra-der", "entra-izq");
    void el.offsetWidth;
    el.classList.add(clase);
  }

  function arriba() {
    var y = caja.getBoundingClientRect().top + window.pageYOffset - 12;
    if (Math.abs(window.pageYOffset - y) > 4) window.scrollTo({ top: y, behavior: quieto ? "auto" : "smooth" });
  }

  function ir(n) {
    var adelante = n > actual;
    var antes = actual >= 0 && actual < items.length ? items[actual].closest(".yc-adviento-apartado") : null;
    actual = Math.max(0, Math.min(n, items.length));
    items.forEach(function (li, i) { li.classList.toggle("actual", i === actual); });
    var fin = actual === items.length;
    var sec = fin ? null : items[actual].closest(".yc-adviento-apartado");
    apartados.forEach(function (a) { a.classList.toggle("actual", a === sec); });
    final.classList.toggle("actual", fin);
    nav.hidden = fin;
    $("#adviento-anterior").disabled = actual === 0;
    if (fin) animar(final, "entra-der");
    else if (sec !== antes) animar(sec, adelante ? "entra-der" : "entra-izq");
    else animar(items[actual], adelante ? "entra-der" : "entra-izq");
    marcar();
    arriba();
  }

  items.forEach(function (li, i) {
    var botones = todas("button", li);
    botones.forEach(function (b) {
      b.addEventListener("click", function () {
        respuestas[li.getAttribute("data-pregunta")] = b.textContent;
        botones.forEach(function (x) {
          x.classList.toggle("selected", x === b);
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        guardar();
        marcar();
        setTimeout(function () { if (actual === i) ir(i + 1); }, quieto ? 0 : 260);
      });
    });
  });

  $("#adviento-anterior").addEventListener("click", function () { ir(actual - 1); });
  $("#adviento-siguiente").addEventListener("click", function () { ir(actual + 1); });
  $("#adviento-revisar").addEventListener("click", function () { ir(0); });

  $("#voy-a-confesarme").addEventListener("click", function () {
    guardar();
    localStorage.setItem("textoAdicional", $("#textoAdicional").value.trim());
    localStorage.setItem("tiempoSinConfesarse", $("#tiempoNumero").value + " " + $("#tiempoUnidad").value);
  });

  // Paso a paso: primero la cita y «Comenzar»; después, una pregunta cada vez.
  document.body.classList.add("adviento-js");
  progreso.hidden = false;
  $("#adviento-revisar").hidden = false;
  var empezar = $("#adviento-empezar");
  empezar.hidden = false;
  empezar.addEventListener("click", function () {
    $("#adviento-intro").hidden = true;
    caja.classList.add("en-marcha");
    ir(0);
  });
  guardar();
})();
