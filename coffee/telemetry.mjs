import { NodeSDK } from '@opentelemetry/sdk-node';
import { context, trace, metrics, logs, SeverityNumber, SpanStatusCode } from '@opentelemetry/api';

const sdk = new NodeSDK({serviceName: 'coffee-checkout'});
sdk.start();
const tracer = trace.getTracer('coffee');
const logger = logs.getLogger('coffee');
const counter = metrics.getMeter('coffee').createCounter('coffee.checkout.requests');
export function begin() {
  const span = tracer.startSpan('payment.charge');
  return event => {
    event.trace_id = span.spanContext().traceId;
    const attributes = {'http.response.status_code': event.status};
    span.setAttributes(attributes);
    if (event.status >= 400) span.setStatus({code: SpanStatusCode.ERROR, message: event.message});
    logger.emit({context: trace.setSpanContext(context.active(), span.spanContext()), body: event.message,
      severityNumber: event.status >= 400 ? SeverityNumber.ERROR : SeverityNumber.INFO,
      severityText: event.severity, attributes});
    counter.add(1, attributes);
    span.end();
  };
}
export const shutdown = () => sdk.shutdown();
