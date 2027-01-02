# Healthcheck do container (02/01/2027)
- Pedido do Jean: aplicação github-site-aiveca estava running:unknown no Coolify por falta de healthcheck, o que também bloqueia o deploy de madrugada (critério verde exige running:healthy).
- Dockerfile: HEALTHCHECK com wget (busybox do Alpine) em http://127.0.0.1:3000/, intervalo 30s, timeout 5s, start-period 40s, 3 retries.
- Consequência: Coolify passa a reportar running:healthy; monitoramento e rotina de madrugada enxergam a saúde real.
