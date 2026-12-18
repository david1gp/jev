import type { Questions } from "../shared/questions.js"
import type { State } from "../state/stateSchema.js"

export type SystemOneRequest<Q extends Questions = Questions> = {
  state: State
  questions: Q
  model?: string
}
