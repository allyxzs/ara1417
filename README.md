# ARA 1417 — Aurora Forecast Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Kp, latitude and darkness in — an honest aurora chance for tonight out.**

## What it does

Estimates aurora visibility probability from the Kp index, your latitude, hours of darkness, cloud cover and moonlight, using a transparent logistic model around the auroral oval boundary (≈ 67° − 2°×Kp). Compare several candidate nights from local JSON and pick the best window. Fully offline.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo example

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

## Run it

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

## Tests

```sh
make check
```

## Privacy

Local-first and private: the server binds only to 127.0.0.1, there is no account, telemetry, CDN or external network call, and your JSON never leaves this machine. Standard library only, zero dependencies.

## Honest limits

A planning heuristic, not a forecast: real aurora depends on live solar wind, Bz direction and local weather. Check official space-weather and weather services before travelling.

## License

MIT © 2026 allyxzs
