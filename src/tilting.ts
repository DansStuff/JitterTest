import { engine, Schemas, Transform } from '@dcl/sdk/ecs'
import { Quaternion, Vector3 } from '@dcl/sdk/math'

// Tilt oscillates around centerDeg by ±amplitudeDeg; periodS is one full back-and-forth (seconds)
export const Tilting = engine.defineComponent('jittertest::Tilting', {
  centerDeg: Schemas.Number,
  amplitudeDeg: Schemas.Number,
  periodS: Schemas.Number,
})

const DEFAULT_TILT = { centerDeg: -12, amplitudeDeg: 0.001, periodS: 6 }

// Tilt axis: the platform diagonal running from corner (-x,-z) to corner (+x,+z)
const TILT_AXIS = Vector3.create(1, 0, 1)

// Entities in main.composite that tilt; all share one clock so they move in lockstep
const TILTING_ENTITY_NAMES = ['ConcaveArena', 'ConvexArena']

export function setupTilting() {
  for (const name of TILTING_ENTITY_NAMES) {
    const entity = engine.getEntityOrNullByName(name)
    if (!entity) {
      console.error(`tilting: entity "${name}" not found`)
      continue
    }
    Tilting.createOrReplace(entity, DEFAULT_TILT)
  }

  let t = 0
  engine.addSystem((dt: number) => {
    t += dt
    for (const [entity, tilt] of engine.getEntitiesWith(Tilting, Transform)) {
      const angle = tilt.centerDeg + tilt.amplitudeDeg * Math.sin((2 * Math.PI * t) / tilt.periodS)
      Transform.getMutable(entity).rotation = Quaternion.fromAngleAxis(angle, TILT_AXIS)
    }
  }, undefined, 'tiltingSystem')
}
