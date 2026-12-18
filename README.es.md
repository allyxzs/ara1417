# ARA 1417 — Aurora Forecast Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Kp, latitud y oscuridad entran; sale una probabilidad honesta de aurora para esta noche.**

## Qué hace

Estima la probabilidad de ver auroras desde el índice Kp, tu latitud, horas de oscuridad, nubes y luz de luna, con un modelo logístico transparente alrededor del borde del óvalo auroral (≈ 67° − 2°×Kp). Compara varias noches candidatas desde un JSON local y elige la mejor ventana. Totalmente sin conexión.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Ejemplo de la demo

```json
{
  "kp": 5,
  "latitude": 64.1,
  "darkness_hours": 7,
  "cloud_pct": 15,
  "moon_pct": 30,
  "probability_pct": 69.6
}
```

## Cómo ejecutarlo

```sh
./bin/ara1417 demo
./bin/ara1417 forecast exemplo/noite.json
./bin/ara1417 grafico > assets/grafico.svg
./bin/ara1417 serve   # http://127.0.0.1:14170
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1417","porta":14170}`
- `GET /api/demo` — deterministic offline demo
- `POST /api/forecast` — main calculation (JSON in, JSON out)

## Pruebas

```sh
make check
```

## Privacidad

Local-first y privado: el servidor escucha solo en 127.0.0.1, sin cuenta, telemetría, CDN ni llamadas de red externas, y tu JSON nunca sale de esta máquina. Solo biblioteca estándar, cero dependencias.

## Límites honestos

Una heurística de planificación, no un pronóstico: la aurora real depende del viento solar en vivo, la dirección de Bz y el tiempo local. Consulta servicios oficiales de clima espacial y meteorología antes de viajar.

## Licencia

MIT © 2026 allyxzs
