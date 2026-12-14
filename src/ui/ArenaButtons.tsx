/** @jsx ReactEcs.createElement */
import ReactEcs, { Button, UiEntity } from '@dcl/sdk/react-ecs'
import { Vector3 } from '@dcl/sdk/math'
import { movePlayerTo } from '~system/RestrictedActions'

// Concave arena (drum, centre 16,16): matches spawnPoints in scene.json, drops onto the inner floor (~y 6.4)
const CONCAVE_POSITION = Vector3.create(13, 7.2, 13)
const CONCAVE_LOOK_AT = Vector3.create(16, 6.7, 16)
// Convex arena (disc, centre 48,16): drops onto the top surface (~y 6.4)
const CONVEX_POSITION = Vector3.create(45, 7.4, 13)
const CONVEX_LOOK_AT = Vector3.create(48, 6.7, 16)

export interface State {}
export const state: State = {}

type UiAction = { state: State; props: Parameters<typeof ArenaButtons>[0]; value?: unknown }

/** @ui-action */
function goToConcave(_: UiAction) {
  void movePlayerTo({ newRelativePosition: CONCAVE_POSITION, cameraTarget: CONCAVE_LOOK_AT, avatarTarget: CONCAVE_LOOK_AT })
}

/** @ui-action */
function goToConvex(_: UiAction) {
  void movePlayerTo({ newRelativePosition: CONVEX_POSITION, cameraTarget: CONVEX_LOOK_AT, avatarTarget: CONVEX_LOOK_AT })
}

export function ArenaButtons(props: {}) {
  return (
    <UiEntity
      uiTransform={{
        width: 240,
        height: 140,
        positionType: 'absolute',
        position: { top: 150, right: 40 },
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Button
        value="Concave arena"
        variant="primary"
        fontSize={22}
        textWrap="nowrap"
        uiTransform={{ width: 240, height: 64 }}
        onMouseDown={() => goToConcave({ state, props })}
      />
      <Button
        value="Convex arena"
        variant="primary"
        fontSize={22}
        textWrap="nowrap"
        uiTransform={{ width: 240, height: 64 }}
        onMouseDown={() => goToConvex({ state, props })}
      />
    </UiEntity>
  )
}
