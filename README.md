# Juego de memoria

Juego de parejas para un jugador hecho con HTML, CSS y JavaScript, sin librerías ni dependencias.

**[Jugar ahora](https://elgrendar.github.io/Memory-Game/)**

Tutorial paso a paso en el blog: [Programar tu juego en HTML5 y JS](https://rafacampanero.es/programar-tu-juego-en-html5-y-js/)

## Cómo se juega

Levanta dos cartas en cada turno. Si son el mismo animal, se quedan boca arriba; si no, se vuelven a tapar. Encuentra las 6 parejas con el menor número de movimientos.

## Qué incluye

- Barajado de Fisher-Yates, para que cualquier orden de las cartas tenga la misma probabilidad.
- Bloqueo del tablero mientras se comparan dos cartas, para que no se puedan levantar tres a la vez.
- Contador de movimientos y parejas, cronómetro y botón «Jugar de nuevo».
- Tablero adaptable a móvil con CSS Grid.
- Accesible: las cartas son botones, se pueden usar con teclado y los lectores de pantalla anuncian el animal al levantarlas.

## Cómo probarlo

Descarga el repositorio y abre `index.html` en el navegador. No hace falta instalar nada.

## Estructura

```
index.html   estructura de la página
style.css    estilos y tablero
app.js       lógica del juego
images/      ilustraciones de las cartas y fondo
```

## Licencia

El código (HTML, CSS y JavaScript) se publica con licencia [MIT](LICENSE).
