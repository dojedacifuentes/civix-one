# Lex Civilis: Núcleo del Acto

App estática de estudio para Derecho Civil I chileno, centrada en la Teoría General del Acto Jurídico.

La experiencia está escrita en español y prioriza claridad jurídica, memorización precisa, práctica de casos y entrenamiento oral. La estética PS1/cyberpunk funciona como ambiente, no como sustituto del estudio.

## Cómo abrir

Abre `index.html` directamente en el navegador.

Para probar instalación PWA y cache offline, sirve la carpeta por HTTP:

```powershell
npx serve .
```

## Contenido

- 13 módulos de estudio: sistema civil, acto jurídico, clasificaciones, elementos, existencia y validez, voluntad, representación, vicios, objeto, causa, formalidades, modalidades, ineficacia y nulidad.
- Sección “Artículos de memoria” con referencias normativas prioritarias.
- Codex con estructura completa: concepto, artículo, definición breve, explicación 80/20, doctrina, ejemplos, error frecuente, pregunta oral, respuestas y sanción.
- Modos de práctica: Artículo exacto, Artículo inverso, Diagnóstico jurídico y Diferencias finas.
- Oral de grado con estructura: concepto, norma, clasificación, efecto, caso y error típico.
- Registro local de errores frecuentes y repasos automáticos.

## Archivos principales

- `index.html`: estructura base de la app.
- `styles.css`: interfaz cyberpunk/noir con prioridad de lectura.
- `data.js`: módulos, artículos, codex, casos, diferencias y pautas orales.
- `app.js`: navegación, persistencia, modos de práctica y registro de errores.
- `manifest.json` y `service-worker.js`: instalación y soporte offline básico.

## Fuentes de estudio usadas

- “APUNTE INTEGRACIÓN DERECHO CIVIL”: Teoría General del Acto Jurídico.
- “RESUMEN CIVIL 1 (MEJÍAS)”: sistema civil, principios y memoria normativa.

La app evita reproducir textos literales completos de artículos cuando no hay certeza suficiente; usa referencia normativa, explicación, utilidad en examen, caso, error típico y efecto.
