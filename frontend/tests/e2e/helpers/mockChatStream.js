// GAP FIX: PawBotWidget.jsx now sends every chat turn through
// POST /chat/stream (Server-Sent Events) instead of the old plain-JSON
// POST /chat -- confirmed live against the real, rebuilt Capstone-AI
// service and its own test suite (tests/mechanics/test_main.py). Every
// spec that mocks the agent's own reasoning step (there's no deterministic
// way to make a real LLM produce a specific tool call on command) needs to
// mock the new endpoint in its new wire format, or the widget's real fetch
// to /chat/stream just falls through to the real network and reaches the
// real agent instead of the scripted response the test wants.
//
// Mirrors _sse_event (Capstone-AI's app/main.py) exactly: one
// `data: <json>\n\n` line per event, text/event-stream content type.

// Fulfills a route with a single real "result" event -- the final and only
// event most of these mocks need (none of these tests assert on progress
// text, which Item 2/3's own dedicated spec covers).
export async function fulfillChatStreamResult(route, resultPayload) {
  await route.fulfill({
    status: 200,
    contentType: 'text/event-stream',
    body: `data: ${JSON.stringify({ type: 'result', ...resultPayload })}\n\n`,
  });
}
