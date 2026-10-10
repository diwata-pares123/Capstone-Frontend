// Real network calls over --runInBand occasionally hit a transient
// ECONNRESET/"fetch failed" between test files (confirmed by hand: the
// exact same request that fails here passes clean seconds later in
// isolation, and a direct curl of the same payload succeeds immediately).
// Not a real bug -- retrying absorbs it without masking an actual
// assertion failure, which would still fail the same way on retry.
//
// `logErrorsBeforeRetry` is deliberately left off: apiClient.js throws
// plain objects ({status, message, data}), not real Error instances, and
// Jest's own formatter for that option crashes trying to print one
// ("TypeError: content.match is not a function" inside jest-message-util)
// -- a reporter display bug, not a test-outcome bug (confirmed: the
// underlying tests still pass/fail correctly, only the verbose pre-retry
// console log was affected). Retries still work without it.
if (typeof jest !== 'undefined' && typeof jest.retryTimes === 'function') {
  jest.retryTimes(2);
}
