import {} from '@dcl/sdk/math'
import { engine } from '@dcl/sdk/ecs'
import { setupUi } from './ui'
import { setupTilting } from './tilting'


export function main() {
    setupUi()

    setupTilting()
}

