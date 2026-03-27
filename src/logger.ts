import Pino from 'pino'

const log = Pino({
    level: "trace",
    transport: {
        target: "@mgcrea/pino-pretty-compact"
    }
})

export default log