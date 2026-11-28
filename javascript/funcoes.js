function mudaFoto(foto) {
	document.getElementById("icone").src = foto;
}

/*
 * A imagem do raio-X usa um image map com coordenadas fixas.
 * Quando a imagem é redimensionada pelo layout responsivo, as áreas
 * clicáveis precisam ser recalculadas na mesma proporção.
 */
function ajustarMapa() {
	var imagem = document.querySelector('img[usemap="#meumapa"]');

	if (!imagem || !imagem.naturalWidth) {
		return;
	}

	var mapa = document.querySelector('map[name="meumapa"]');

	if (!mapa) {
		return;
	}

	var escala = imagem.clientWidth / imagem.naturalWidth;

	if (!escala || !isFinite(escala)) {
		return;
	}

	var areas = mapa.getElementsByTagName("area");

	for (var i = 0; i < areas.length; i++) {
		var area = areas[i];

		if (!area.getAttribute("data-coords-originais")) {
			area.setAttribute("data-coords-originais", area.getAttribute("coords"));
		}

		var coords = area.getAttribute("data-coords-originais").split(",").map(Number);

		for (var j = 0; j < coords.length; j++) {
			coords[j] = Math.round(coords[j] * escala);
		}

		/* No círculo, o terceiro valor é o raio e também deve ser escalado. */
		area.setAttribute("coords", coords.join(","));
	}
}

window.addEventListener("load", ajustarMapa);
window.addEventListener("resize", ajustarMapa);
