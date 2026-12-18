# ARA 1417 — Aurora Forecast Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Kp, latitude e escuridão entram — uma chance honesta de aurora para esta noite sai.**

## O que faz

Estima a probabilidade de ver aurora a partir do índice Kp, da sua latitude, horas de escuridão, nuvens e luz da lua, com um modelo logístico transparente em torno da borda do oval auroral (≈ 67° − 2°×Kp). Compare várias noites candidatas de um JSON local e escolha a melhor janela. Totalmente offline.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Exemplo da demo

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

## Como rodar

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

## Testes

```sh
make check
```

## Privacidade

Local-first e privado: o servidor escuta só em 127.0.0.1, sem conta, telemetria, CDN ou chamada de rede externa, e seu JSON nunca sai desta máquina. Só biblioteca padrão, zero dependências.

## Limites honestos

Uma heurística de planejamento, não uma previsão: a aurora real depende do vento solar ao vivo, da direção do Bz e do tempo local. Consulte serviços oficiais de clima espacial e meteorologia antes de viajar.

## Licença

MIT © 2026 allyxzs
