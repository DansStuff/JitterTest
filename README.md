# JitterTest

A minimal Decentraland SDK7 scene that reproduces **avatar jitter on a slowly tilting floor**.

![Avatar jittering on the tilting platform](docs/jitter.gif)

## What it shows

Two platforms (a concave drum and a convex disc) are tilted by a system in [`src/tilting.ts`](src/tilting.ts). Each frame it sets the platform's rotation to a fixed −12° lean plus a sine oscillation with a **very low amplitude (0.001°)** and a 6 s period.

The floor barely moves at all, yet an avatar standing still on it starts to **jitter**: the character controller reacts to these extremely small changes in floor tilt. The same behaviour seems to appear on both the concave and the convex collider. The preview above shows the avatar standing still on the convex disc while the jitter happens.

Reproduced in the **Decentraland Unity Explorer (desktop) v0.205.0-alpha**.

## Try it

```
npm install
npm run start
```

Use the **Concave arena** / **Convex arena** buttons (top right) to teleport between the two platforms. The tilt parameters (`centerDeg`, `amplitudeDeg`, `periodS`) are set in `DEFAULT_TILT` in `src/tilting.ts`.
