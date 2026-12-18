import * as v from "valibot"
import { questionsSchema } from "../shared/questionsSchema.js"
import { stateSchema } from "../state/stateSchema.js"
import { systemOneImageSchema } from "./systemOneImageSchema.js"

export const systemOneRequestSchema = v.object({
  state: stateSchema,
  model: v.optional(v.string()),
  questions: questionsSchema,
  images: v.optional(v.pipe(v.array(systemOneImageSchema), v.minLength(1), v.maxLength(4))),
})
