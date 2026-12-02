# Contribuir a agent-skills-template

Guía para mantener la plantilla y su instalador.

## Requisitos

- Node.js >= 18 para usar el instalador; >= 21 para ejecutar los tests, porque `node --test` recibe un patrón glob.
- pnpm
- Git

## Alcance del repositorio

- `AGENTS.md`: comportamiento portable del agente.
- `CONTEXTO.md`: hechos del proyecto (plantilla editable).
- `agent-skills-installer/`: instalador de skills desde `skills-hub`; concentra el código, los tests y el tooling.

Todo cambio de código se hace dentro de `agent-skills-installer/`. Los documentos de la raíz solo se tocan cuando el cambio es de contenido, no de tooling.

## Flujo de trabajo

1. Crea una rama desde `main` con el formato `tipo/nombre-corto` (por ejemplo `feature/add-validate-script`, `docs/update-contributing`).
2. Implementa el cambio dentro de `agent-skills-installer/`.
3. Ejecuta la validación completa.
4. Abre el PR hacia `main` con el cuerpo redactado en prosa y solo los fragmentos de código necesarios.

## Verificación local

Antes de commitear o abrir un PR, ejecuta:

```bash
cd agent-skills-installer
pnpm run validate
```

`validate` ejecuta tres fases y detiene el proceso en la primera que falle:

1. `pnpm install`: instala dependencias con el lockfile del directorio.
2. `pnpm run check:fix`: aplica formato y lint con Biome.
3. `pnpm run test`: corre las pruebas con el runner de Node.

Solo si las tres fases terminan bien se imprime el cuadro `Aprobado`. Cualquier fallo muestra el detalle del comando que lo produjo y devuelve código de salida distinto de cero.

Comandos individuales útiles:

```bash
cd agent-skills-installer
pnpm install
pnpm run check
pnpm run check:fix
pnpm run test
```

## Integración continua

El workflow `Validate` corre en cada PR hacia `main` que toque `agent-skills-installer/**` o el propio workflow. Usa la misma ruta que el flujo local (`pnpm run validate`), de modo que un PR no se mergea con formato, lint o tests rotos.

## Finales de línea

El repositorio define `* text=auto eol=lf` en `.gitattributes`. Los archivos se guardan y se entregan con LF en cualquier sistema operativo, así que Biome no reporta diferencias de formato según la plataforma. Los scripts `.bat`, `.cmd` y `.ps1` quedan en CRLF.

Si vienes de un clon anterior al atributo, ejecuta una vez:

```bash
git add --renormalize .
```

## Checklist

- [ ] El cambio vive en `agent-skills-installer/` si es código.
- [ ] `pnpm run validate` imprime `Aprobado`.
- [ ] Los tests nuevos cubren el comportamiento agregado.
- [ ] La documentación afectada (`SKILLS_INSTALLER.md`, `AGENTS.md`) quedó actualizada.
- [ ] El PR explica el motivo del cambio en prosa, no solo el listado de archivos.
