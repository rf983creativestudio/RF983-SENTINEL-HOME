# SENTINEL HOME — Future Hardware Integration Contract

**Status: design document only. No live endpoint is implemented in release 0.2.0.**

This document defines a small, transport-neutral event contract for a future ESP32 controller. It is not a live API and must not be interpreted as proof that hardware is connected.

## Device identity

Each controller should have a provisioned identifier such as `sentinel-home-main`. Device credentials must be unique, stored outside source control, and revocable. Do not use a shared hard-coded secret in firmware or this public repository.

## Event payload

A future authenticated controller may submit an event with this logical shape:

```json
{
  "schema": "rf983.sentinel.event.v1",
  "device_id": "sentinel-home-main",
  "event_id": "unique-device-generated-id",
  "sensor_id": "main-entry",
  "state": "open",
  "occurred_at": "2026-12-11T08:30:00Z",
  "sequence": 42,
  "quality": {
    "rssi_dbm": -61,
    "battery_percent": null
  }
}
```

Allowed states: `open`, `closed`, `tamper`, `offline`, `online`. Sensor IDs must be provisioned in configuration; arbitrary IDs should be rejected.

## Required server-side checks before deployment

- TLS only; authenticate every device with a unique revocable credential.
- Validate schema, size, timestamps, sensor registration and allowed states.
- Reject duplicate `event_id` values and stale sequence numbers.
- Apply per-device rate limits and record server receipt time separately.
- Never trust device timestamps as the only ordering source.
- Keep credentials and household network information out of Git.
- Store events with retention and deletion controls.
- Do not expose a public unauthenticated endpoint that can trigger alerts.

## Offline behaviour

The controller should queue a bounded number of events locally when the network is unavailable, preserve their original event IDs and sequence numbers, and retry with backoff. On reconnection, the server should deduplicate retries. A connectivity gap must be shown as a monitoring limitation, not silently treated as a secure state.

## Privacy boundaries

Only approved doors and shared-area access points should be monitored. No bathroom or private-bedroom occupancy monitoring is specified. Camera integration, if later approved, is separate from this contact-sensor event contract.

## Release status

Release 0.2.0 has no device endpoint, authentication backend, remote storage, real push service, or hardware integration. All current UI actions are simulations.
