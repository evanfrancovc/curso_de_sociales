# Curso de Ciencias Sociales: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- Contenido: `departamentos.js` (datos de los 9 departamentos; las preguntas salen solas de ahí) y `temas.js` (las lecciones de cada curso). `mapa.js` tiene las formas, `ejercicios.js` arma las rondas, `comun/v1/avance.js` de la página principal guarda el avance e `index.html` lo muestra e imprime.
- Los niveles van de 0 a 3, como en los otros cursos: 5.º y 6.º de primaria, 1.º y 2.º de secundaria.
- La base es el plan de Bolivia. Un tema de otro país lleva `extra:true` y su `plan` dice de dónde viene: sale en "Para saber más", nunca en las preguntas mezcladas.
- `aprende.js` tiene el material para aprender: palabras clave, explicación, línea del tiempo, mapa, caso, pregunta resuelta y enlaces de cada lección (por su `id`), y lo mismo para cada departamento. Toda lección nueva necesita el suyo. En papel ocupa una hoja.
- Un enlace nuevo debe ser gratuito, en español y apto para menores. Ábrelo y léelo antes de ponerlo; no lo escribas de memoria.
- Si agregas una lección, pon también su nombre en `RONDAS`, en el `index.html` de la página principal.
- En las preguntas, la correcta va primero y solo una opción puede ser válida. Santa Cruz y Pando tienen el mismo aniversario: no preguntes "¿qué departamento celebra el 24 de septiembre?".
- Cada lección cabe en una hoja. Si la alargas, revisa la impresión en carta y A4.
- Todo dato necesita fuente. Si las fuentes no coinciden, pon solo el año o dilo en el texto. En temas políticos, cuenta los hechos sin tomar partido.
- Un cambio en `departamentos.js` o `temas.js` puede cambiar las hojas ya impresas con el mismo número: avisa.
- El avance vive en `public.progress` con `course = "sociales"`, y en `localStorage` con el prefijo `sociales:`. Si agregas un dato, agrégalo también en `juntar` y `falta` de `comun/v1/avance.js`, y prueba los seis cursos que lo usan.
- El repaso usa las 5 cajas de Inglés, solo con las preguntas de departamentos. Su nombre (`d:oruro:fecha`) y el `id` de cada lección no se cambian: se perdería el avance.
- El mapa viene de Natural Earth (dominio público) y está simplificado: no sirve para medir límites.
- Las preguntas son públicas: sirven para practicar, no para certificados.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
