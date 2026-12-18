# Penpot local (agustina-bermejo-design)

Penpot 2.18 self-hosted, solo en 127.0.0.1. Datos en volúmenes Docker (`penpot_penpot_postgres_v15`, `penpot_penpot_assets`).

- URL: http://localhost:9001  (mailpit: http://localhost:8025)
- Usuario local: ver `credenciales-locales.txt` (no versionar).
- Secreto: `.env` (PENPOT_SECRET_KEY, PENPOT_VERSION). No cambiarlo: invalida sesiones.
- MCP: servicio `penpot-mcp` incluido en el compose; endpoint http://localhost:9001/mcp/stream (flag enable-mcp ya activo).
  Registrado en Claude Code con: `claude mcp add --transport http --scope user penpot http://localhost:9001/mcp/stream`
  Luego en Claude Code: `/mcp` > penpot > Authenticate. En Penpot, abrir el archivo y MCP > Connect (la pestaña debe quedar abierta y activa).

## Levantar / bajar

Docker Desktop tiene `credsStore: desktop`, que cuelga los pulls. Si el `up` no baja imágenes, usar una config sin ese helper:

    mkdir -p /tmp/dcfg && echo '{}' > /tmp/dcfg/config.json && ln -sfn ~/.docker/cli-plugins /tmp/dcfg/cli-plugins
    export DOCKER_CONFIG=/tmp/dcfg DOCKER_HOST=unix:///Users/gabriel/.docker/run/docker.sock

    cd "<esta carpeta>"
    docker compose -p penpot -f docker-compose.yaml up -d      # levantar
    docker compose -p penpot -f docker-compose.yaml down       # bajar (datos se conservan)
    docker compose -p penpot -f docker-compose.yaml down -v    # bajar y BORRAR datos

Memoria: ~1 GB en total con los 8 contenedores.
Cambios al compose oficial: puertos atados a 127.0.0.1, PENPOT_SECRET_KEY desde .env.
