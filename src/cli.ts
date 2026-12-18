#!/usr/bin/env node

import { cliRun } from "./cli/cliRun.js"
import { jevCliApplication } from "./cliApplication.js"

await cliRun(jevCliApplication, process.argv.slice(2), process)
