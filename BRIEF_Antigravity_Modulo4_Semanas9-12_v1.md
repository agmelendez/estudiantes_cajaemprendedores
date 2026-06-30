# BRIEF ANTIGRAVITY — Mejoras Módulo 4 (Semanas 9–12)
## Caja de Herramientas IA para MiPYME · UCR-CIOdD/DIPROVID

**Repositorio:** `github.com/agmelendez/estudiantes_cajaemprendedores`
**Rama de trabajo:** crear `fix/modulo4-semanas9-12` desde `main` (NO editar `main` directo).
**Naturaleza del cambio:** 100 % capa de contenido. No se toca `assets/js/`, `index.html` ni CSS.
**Despliegue:** GitHub Pages publica desde `main`. El cambio entra en producción al hacer *merge* + *push*.

---

## 0. CONTEXTO TÉCNICO QUE EL AGENTE DEBE INTERNALIZAR ANTES DE EDITAR

1. **El contenido del curso es *data-driven*.** Cada "semana" está compuesta por 6 "unidades" almacenadas como objetos en `contenido/unidades.json`. El texto que ve el estudiante vive en el campo `html` de cada unidad.

2. **Estructura de una semana (orden de unidades):**
   `u01` Objetivos → `u02` Reto/Actividad → `u03` Práctica Guiada → `u04` Conceptos Clave → `u05` Compartir → `u06` Rúbrica.

3. **⚠️ EL ORDEN LO DEFINE LA POSICIÓN EN EL ARREGLO, NO EL CAMPO `orden`.**
   `assets/js/renderUnidad.js` y `renderSemana.js` filtran por `semanaId` y navegan por **índice del arreglo** (`units[unitIndex+1]`). NO existe ningún `.sort((a,b)=>a.orden-b.orden)` en el código. Por lo tanto:
   - Para **reordenar** una unidad hay que **mover físicamente el objeto** dentro del arreglo `unidades.json`.
   - Cambiar solo el número de `orden` **no produce ningún efecto visible**.
   - Tras mover, **renumerar el campo `orden`** de las unidades afectadas para mantener coherencia (aunque el render lo ignore, evita confundir a mantenedores futuros).

4. **⚠️ NO RENOMBRAR LOS `id` DE UNIDAD.** El `id` (p. ej. `m3-s11-u04`) es la clave del progreso guardado del estudiante (`Estado.datos.progreso.unidades[id]` en `localStorage`). Reordenar = mover el objeto **conservando su `id` original**. Renombrar `id` huérfana el progreso ya guardado.

5. **⚠️ VALIDACIÓN DE JSON ES CRÍTICA.** La app carga con `fetch().then(r => r.json())`. Una coma colgante o una comilla sin escapar rompe el *parse* y el sitio entero muestra el mensaje de error de carga. Tras CADA edición:
   ```bash
   python3 -c "import json; json.load(open('contenido/unidades.json')); print('unidades OK')"
   python3 -c "import json; json.load(open('contenido/glosario.json')); print('glosario OK')"
   ```

6. **Escapado de comillas.** El HTML de reemplazo de este brief usa **comillas simples** en los atributos para evitar conflictos con las comillas dobles del JSON. No cambiar a comillas dobles sin escaparlas.

7. **Terminología oficial (de `CLAUDE.md`) — respetar:** Modelo CIFRCE (no "framework/técnica"), "proceso primero, herramienta después", Human-in-the-Loop, Ley 8968 (protección de datos CR). Paleta UCR: azul `#003366`, medio `#1A5276`, claro `#2E86C1`. Evitar estilos en línea salvo necesidad.

---

## 1. OPERACIÓN A — Editar `html` de Prácticas Guiadas (Semanas 9, 10, 11, 12)

Para cada unidad listada, **reemplazar el valor del campo `html`** por el bloque indicado. No tocar `id`, `semanaId`, `tipo`, `titulo`, `boton`, `requiereAccion`.

### 1.1 · `m3-s9-u03` (Práctica Guiada — Identidad Visual)
**Objetivo del cambio:** especificar rutas dentro de Canva, usar nombres en español, y **cerrar la brecha con el objetivo** añadiendo *tono de comunicación* e *imagen de marca con IA generativa*.

Nuevo `html`:
```html
<p>Trabajará dentro de <strong>Canva</strong>. Las opciones aparecen en español si su cuenta está configurada en ese idioma; entre paréntesis se indica el nombre en inglés por si su interfaz aún está en inglés.</p>
<ol>
<li><strong>Defina su paleta y tipografía con IA.</strong> En ChatGPT (o Gemini) use el prompt: <em>'Sugiere una paleta de 4 colores hexadecimales y 2 tipografías para una [soda/tienda/servicio] que quiere transmitir [familiaridad, frescura]. Indica para qué usar cada color.'</em></li>
<li><strong>Defina el tono de comunicación.</strong> Pida a la IA: <em>'Define en 3 adjetivos el tono de voz de mi marca y dame 2 ejemplos de cómo saludaría a un cliente en redes sociales.'</em> Anote ese tono: lo usará en las semanas 10 y 12.</li>
<li><strong>Cargue todo en el Kit de Marca de Canva.</strong> En Canva, menú lateral izquierdo → <strong>'Marca' / 'Kit de marca'</strong> (en inglés: <em>Brand Hub / Brand Kit</em>). Agregue ahí los colores hexadecimales, las tipografías y, si tiene, su logo. Requiere cuenta Canva (la versión gratuita permite 1 kit de marca).</li>
<li><strong>Genere la imagen/identidad de marca con IA.</strong> Use un generador de imágenes (la función de Canva <strong>'Generar imagen con IA' / Magic Media</strong>, o ChatGPT/Gemini con imágenes) para crear un logo o imagen distintiva. Prompt sugerido: <em>'Logo minimalista para [nombre del negocio], rubro [...], usando los colores [hex]. Estilo limpio, fondo transparente.'</em></li>
<li><strong>Cree 5 plantillas para redes con Diseño Mágico.</strong> En Canva use <strong>'Diseño Mágico'</strong> (en inglés: <em>Magic Design</em>): suba una foto de su producto, deje que la IA proponga piezas y edítelas aplicando su Kit de Marca (colores, tipografías y tono ya definidos).</li>
</ol>
<p><strong>Resultado esperado:</strong> Kit de Marca configurado (colores + tipografías + tono) y 5 plantillas coherentes listas para publicar.</p>
```

> Opcional recomendado: en `m3-s9-u02` (`html`), reemplazar la línea del entregable por una que mencione también el tono y la imagen de marca, para alinear el reto con el objetivo:
> `<p><strong>Entregable:</strong> Enlace al Kit de Marca de Canva (colores, tipografías y tono) + imagen/logo de marca generado con IA + set de 5 plantillas personalizadas.</p>`

### 1.2 · `m3-s10-u03` (Práctica Guiada — Producción Audiovisual)
**Objetivo del cambio:** paso a paso detallado, ya que cada paso usa una herramienta distinta.

Nuevo `html`:
```html
<p>Producirá un video de 30–60 s encadenando 4 herramientas. Haga un paso a la vez y guarde cada salida antes de pasar a la siguiente.</p>
<ol>
<li><strong>Guion (LLM — ChatGPT o Gemini).</strong> Pida: <em>'Escribe un guion de locución de 40 segundos para un video promocional de [producto/servicio], estructura AIDA (Atención, Interés, Deseo, Acción), tono [el tono de marca de la semana 9], en español de Costa Rica. Máximo 90 palabras.'</em> Revise y ajuste el texto: usted es el control de calidad final.</li>
<li><strong>Voz (Eleven Labs).</strong> Entre a elevenlabs.io → 'Text to Speech'. Pegue el guion, elija una voz en español, genere y <strong>descargue el audio MP3</strong>. (La cuenta gratuita rinde para clips cortos.)</li>
<li><strong>Edición (CapCut).</strong> Abra CapCut (escritorio o móvil) → nuevo proyecto → importe el MP3 y sus tomas de video/fotos. Active <strong>'Subtítulos automáticos' / 'Auto captions'</strong> para transcribir la voz. Ajuste el ritmo cortando los silencios y sincronizando imagen con audio.</li>
<li><strong>(Opcional) Presentador digital (Synthesia o HeyGen).</strong> Si quiere un avatar que hable el guion, créelo en HeyGen o Synthesia y descárguelo como clip para insertarlo en CapCut. Es opcional: solo si su pieza necesita un presentador a cámara.</li>
<li><strong>Exporte y declare el uso de IA.</strong> Exporte en 1080p. Si usó voz sintética o avatar, agregue una línea de transparencia en los créditos (ver Conceptos Clave de esta semana).</li>
</ol>
<p><strong>Resultado esperado:</strong> archivo o enlace de un video publicable, con subtítulos y narración sincronizados.</p>
```

### 1.3 · `m3-s11-u03` (Práctica Guiada — Prefactibilidad)
**Objetivo del cambio:** nombrar herramientas, invocar el Modelo CIFRCE, y detallar el punto 3 (punto de equilibrio).

Nuevo `html`:
```html
<p>Herramientas sugeridas: <strong>Gemini</strong> (búsqueda con datos actualizados), un <strong>LLM</strong> de su preferencia (ChatGPT/Claude/Gemini) para la proyección, y una hoja de cálculo (Google Sheets/Excel). Para mejores resultados, redacte sus prompts con el <strong>Modelo CIFRCE</strong> (Contexto, Instrucción, Formato, Rol, Criterios, Ejemplos).</p>
<ol>
<li><strong>Investigue el mercado (Gemini).</strong> Pida estimaciones de tamaño de mercado de su nuevo sector y recopile los precios de la competencia. Anote las fuentes.</li>
<li><strong>Proyecte el flujo de caja (LLM).</strong> Provea sus datos y pida: <em>'Proyecta un flujo de caja simple a 6 meses para este nuevo producto. Presenta en una tabla revisable: (a) supuestos usados, (b) riesgos de error de cada supuesto, (c) criterios de decisión clave y (d) datos que faltan para afinar la proyección.'</em></li>
<li><strong>Calcule el punto de equilibrio y elija el canal.</strong> El punto de equilibrio es el número de unidades (o el monto de ventas) donde los ingresos igualan a los costos: <em>Punto de equilibrio = Costos fijos ÷ (Precio de venta unitario − Costo variable unitario)</em>. Pida al LLM que lo calcule con sus cifras y que le diga en qué mes lo alcanzaría según el flujo del paso 2. Luego compare canales (redes sociales vs. web propia) considerando costo de adquisición y alcance, y justifique cuál conviene.</li>
</ol>
<p><strong>Resultado esperado:</strong> insumos listos para redactar el Documento de Prefactibilidad de 2–3 páginas con decisión ir / no-ir.</p>
```

### 1.4 · `m3-s12-u03` (Práctica Guiada — Campaña AIDA)
**Objetivo del cambio:** español + significado de AIDA, herramientas definidas por paso, y formato del entregable.

Nuevo `html`:
```html
<p>Integrará todo lo del módulo en una campaña. Herramientas por paso: un <strong>LLM</strong> para los textos, <strong>Canva</strong> para los visuales, <strong>Google Forms</strong> para la captación y su <strong>CRM</strong> (Google Sheets o el que use) para el registro.</p>
<ol>
<li><strong>Redacte la secuencia con el marco AIDA</strong> (Atención = gancho inicial; Interés = el problema que resuelve; Deseo = su propuesta de valor; Acción = enlace o llamado de compra). Pida al LLM: <em>'Redacta 3 anuncios para redes y 2 correos siguiendo AIDA para [producto], tono [marca de la semana 9].'</em></li>
<li><strong>Defina la ruta de captación:</strong> anuncio en redes sociales → formulario en Google Forms → registro automático en su CRM → correo de bienvenida.</li>
<li><strong>Arme el plan de lanzamiento de 7 días:</strong> indique qué publicar cada día y fije las metas mínimas (ventas y *leads*).</li>
</ol>
<p><strong>Formato del entregable:</strong> entregue <strong>un único documento</strong> (Google Doc o PDF) que contenga: (1) el plan de campaña AIDA escrito, y (2) los <strong>enlaces</strong> a cada activo producido en el módulo —Kit de Marca, video, documento de prefactibilidad y formulario de captación—. No adjunte los archivos por separado: use enlaces dentro del documento.</p>
```

> Opcional: en `m3-s12-u02` (`html`), alinear la frase del entregable con lo anterior ("un documento con enlaces a los activos") para que reto y práctica coincidan.

---

## 2. OPERACIÓN B — Reordenar "Conceptos Clave" antes de la práctica (Semanas 11 y 12)

**Pedido del documento:** Conceptos Clave no debe ir de último; debe ir más al inicio de la semana.
**Decisión de diseño:** mover `u04` (Conceptos Clave) a la posición **inmediatamente después de Objetivos (`u01`) y antes del Reto (`u02`)**, para que el estudiante entienda el concepto antes de actuar (escalonamiento concepto→práctica). `u01` sigue siendo el primero, por lo que `unidadInicial` en `semanas.json` NO cambia.

### Cómo ejecutarlo (para s11 y s12, idéntico):
1. En `contenido/unidades.json`, localice el bloque de objetos de la semana (`m3-s11-u01` … `m3-s11-u06`).
2. **Mueva el objeto completo `m3-s11-u04`** (Conceptos Clave) para que quede **justo después de `m3-s11-u01`** y antes de `m3-s11-u02`. Conserve su `id` intacto.
3. Renumere el campo `orden` de esa semana para que sea consecutivo en el nuevo orden visual:
   - `u01` Objetivos → `orden: 1`
   - `u04` Conceptos Clave → `orden: 2`
   - `u02` Reto → `orden: 3`
   - `u03` Práctica Guiada → `orden: 4`
   - `u05` Compartir → `orden: 5`
   - `u06` Rúbrica → `orden: 6`
   (Los `id` se mantienen; solo cambia la posición en el arreglo y el número de `orden`.)
4. Repita exactamente para la **Semana 12** (`m3-s12-u04` después de `m3-s12-u01`).

> **Nota:** El documento NO pide reordenar las semanas 9 y 10. Si se desea consistencia pedagógica en las cuatro semanas, aplicar la misma operación a `m3-s9-u04` y `m3-s10-u04` — pero solo con confirmación de Agustín, porque excede lo solicitado.

---

## 3. OPERACIÓN C — Glosario (auto-tooltips en todo el sitio)

En `contenido/glosario.json` (arreglo de objetos `{ "termino", "definicion" }`), **añadir** las siguientes entradas (no duplicar las existentes: ya están IA, IA generativa, LLM, prompt, CIFRCE, RHEC, Human-in-the-Loop, CRM, ROI, prefactibilidad, Ley 8968…). Esto hace que "AIDA", "Brand Kit", etc. muestren su significado automáticamente donde aparezcan.

```json
{ "termino": "AIDA", "definicion": "Modelo clásico de marketing que describe las 4 etapas por las que pasa un cliente: Atención, Interés, Deseo y Acción. Se usa para estructurar anuncios, correos y embudos de venta." },
{ "termino": "Brand Kit", "definicion": "Kit de Marca: conjunto de elementos visuales y de comunicación de un negocio (paleta de colores, tipografías, logo y tono de voz) que se definen una vez y se reutilizan para mantener consistencia." },
{ "termino": "Diseño Mágico", "definicion": "Funcion de Canva (en ingles 'Magic Design') que, a partir de una imagen o una idea, genera automaticamente propuestas de diseno editables para redes sociales y otros formatos." },
{ "termino": "punto de equilibrio", "definicion": "Nivel de ventas en el que los ingresos igualan a los costos totales: a partir de ahi el negocio empieza a generar ganancia. Se calcula como Costos fijos / (Precio unitario - Costo variable unitario)." },
{ "termino": "flujo de caja", "definicion": "Proyeccion de las entradas y salidas de dinero de un negocio en un periodo, que permite ver si habra liquidez suficiente mes a mes." }
```
*(Si el archivo usa comillas tipográficas o acentos escapados, respetar la convención existente del archivo. Las definiciones de arriba evitan caracteres conflictivos a propósito.)*

---

## 4. CRITERIOS DE ACEPTACIÓN (verificar antes del *merge*)

- [ ] `json.load` pasa sin error en `unidades.json` y `glosario.json`.
- [ ] Las 4 Prácticas Guiadas (`m3-s9/10/11/12-u03`) muestran el nuevo contenido detallado.
- [ ] En Semana 11 y 12, al recorrer la semana, "Conceptos Clave" aparece **antes** del Reto y de la Práctica Guiada; "Objetivos" sigue siendo el Paso 1.
- [ ] Ningún `id` de unidad fue renombrado (probar que el progreso guardado previo no se rompe: abrir una semana ya iniciada y confirmar que el avance persiste).
- [ ] El contador "Paso N de 6" y la barra de progreso siguen mostrando 6 pasos por semana.
- [ ] Los *tooltips* de glosario aparecen sobre AIDA / Brand Kit / punto de equilibrio.
- [ ] No se modificó nada en `assets/js/`, `index.html` ni CSS.
- [ ] Terminología conforme a `CLAUDE.md` (CIFRCE, Human-in-the-Loop, Ley 8968).

## 5. Prueba local antes de publicar
```bash
# Servir el sitio localmente (la app necesita servidor por el fetch de JSON)
python3 -m http.server 8000
# Abrir http://localhost:8000  y navegar a Módulo 4 → Semanas 9 a 12
```

## 6. Publicación
```bash
git add contenido/unidades.json contenido/glosario.json
git commit -m "Mejora Modulo 4 (S9-S12): practicas guiadas detalladas, Conceptos Clave antes de practica (S11-S12), glosario AIDA/Brand Kit"
git push origin fix/modulo4-semanas9-12
# Abrir PR hacia main y revisar antes de mergear (GitHub Pages despliega desde main)
```

---
*Brief generado para flujo Antigravity · Módulo 4, Semanas 9–12 · UCR-CIOdD/DIPROVID.*
