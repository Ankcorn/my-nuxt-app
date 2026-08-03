import { trace } from '@opentelemetry/api'

export default defineEventHandler(({ context }) => {
    const span = trace.getActiveSpan()
    span?.setAttribute('app.endpoint', 'hello')

    return {
        hello: 'world'
    }
});