# 03: Cliente OAuth del arnés (`entrar`, `salir`, llavero, refresco)

**Fuente:** `docs/diseno/spec-arnes.md` §4 y seam 6. ADR 0007.
**Bloqueado por:** ninguno técnico (solo usa el OAuth Server de Supabase y el MCP que ya existen). Se construye después de 02 por el orden de la spec; puede ir en paralelo.
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Alcance

La parte del script que entra a Relevo sin service role, como cliente público con PKCE del OAuth 2.1 Server de Supabase, y le entrega al resto del script un cliente MCP listo.

- Punto de entrada `pnpm arnes <comando>` (Node + TypeScript como los demás scripts de `scripts/`), con por ahora solo `entrar` y `salir`. Los tickets 04 a 06 le agregan `abrir` y `cerrar`. Carpeta `scripts/arnes/`.
- `arnes entrar`: registro dinámico del cliente «Relevo arnés» si no hay uno guardado; abre el navegador en la pantalla de consentimiento; servidor local de un solo uso en `http://127.0.0.1:<puerto>/callback` con `state`; intercambia el código por tokens. No cambia la lista de redirects de Relevo.
- Almacenamiento: tokens (access y refresh) en el llavero de macOS, servicio `relevo-arnes`, cuenta = URL del MCP, con el comando `security` (sin dependencias nuevas). `client_id` y URL del MCP en `~/Library/Application Support/relevo-arnes/`. Nada en el repo ni en variables de entorno del repo.
- El llavero va detrás de un puerto pequeño (`leer`, `guardar`, `borrar`) con un doble en memoria para tests.
- Refresco: antes de cada comando, si al token le quedan menos de 5 minutos, lo refresca y guarda el par nuevo (el refresh token rota). Si falla, se detiene con «Corre `arnes entrar` de nuevo» y no hace nada más.
- `arnes salir`: borra tokens del llavero y el archivo del cliente.
- Cliente MCP con el SDK oficial (`@modelcontextprotocol/client`, ya en el repo) y el token como bearer. La URL del MCP sale de la configuración del arnés con valor por defecto de producción y una variable de entorno para apuntar a local o preview; como la configuración por repo llega en el ticket 04, aquí basta un módulo mínimo de URL que 04 amplía.
- Nunca imprimir ni registrar tokens.

## Hecho cuando

- [ ] e2e contra el OAuth Server local, con el mismo flujo que `tests/support/mcp.ts`: registro, intercambio de código y refresco funcionan, y el cliente obtenido llama `ver_lote` o `mi_turno` con éxito (sin service role).
- [ ] Refresco: con un token a punto de vencer se refresca y se guarda el par nuevo; con un refresh token inválido el mensaje es «Corre `arnes entrar` de nuevo» y no se hace ninguna llamada más.
- [ ] `salir` deja el doble de llavero y el archivo del cliente vacíos.
- [ ] El adaptador real de `security` existe y tiene un comentario de qué se probará solo en la prueba manual (H2); no se corre en CI.
- [ ] Todo lo que el script escriba queda `via='mcp'` (comprobado en el e2e con un `responder`).
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y e2e en verde. `CHANGELOG.md` con una línea.

## Tests

- e2e (Playwright o Vitest de integración, lo que use mejor el helper existente) contra Supabase local.
- Unit: refresco con relojes y llavero falsos; manejo de `state` incorrecto; servidor loopback de un solo uso.

## Notas

- No se corre `arnes entrar` contra producción en este ticket: eso es H2 de Henry.
- Si el consentimiento del OAuth Server local no acepta el loopback como describe la spec, detenerse y preguntar (la spec afirma que ya lo acepta).
