// node --test builder/test_message_ticks.mjs
// The rule for the ticks on messages, read out of the real block, with no page and no server.
import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs";
const src = readFileSync(new URL("./src/blocks/47-feature-messages.html", import.meta.url), "utf8");
const rule = src.split("/*TICK-RULE*/")[1].split("/*/TICK-RULE*/")[0];
const { micros, tickOf } = new Function(rule + "; return { micros, tickOf };")();
const at = (x) => "2026-12-28T21:00:00." + x + "+00:00";
const k = { ticks_from: at("1"), delivered_upto: at("500002"), viewed_from: at("200001"), viewed_upto: at("300001") };

test("before ticks_from: nothing", () => assert.equal(tickOf(at("099999"), k), ""));
test("exactly at ticks_from: a tick", () => assert.equal(tickOf(at("100000"), k), "delivered"));
test("both ends of viewed are included, one microsecond outside is not", () => {
  assert.equal(tickOf(at("200000"), k), "delivered"); assert.equal(tickOf(at("200001"), k), "viewed");
  assert.equal(tickOf(at("300001"), k), "viewed"); assert.equal(tickOf(at("300002"), k), "delivered");
});
test("delivered ends at its microsecond", () => { assert.equal(tickOf(at("500002"), k), "delivered"); assert.equal(tickOf(at("500003"), k), "sent"); });
test("only ticks_from, as for a request or a block: sent", () => assert.equal(tickOf(at("5"), { ticks_from: at("1"), delivered_upto: null, viewed_from: null, viewed_upto: null }), "sent"));
test("half of viewed missing is not viewed", () => assert.equal(tickOf(at("25"), { ...k, viewed_from: null }), "delivered"));
test("no answer, an empty answer or a broken time: nothing", () => { for (const x of [null, undefined, {}, { ticks_from: null }]) assert.equal(tickOf(at("5"), x), ""); assert.equal(tickOf("soon", k), ""); assert.equal(tickOf(null, k), ""); });
test("the server drops closing zeros: .1 is .100000, none is .000000", () => { assert.equal(micros(at("1")), micros(at("100000"))); assert.equal(micros("2026-12-28T21:00:00+00:00"), micros(at("000000"))); });
test("time zones and Z are the same moment", () => { for (const z of ["2026-12-28T22:00:00.123456+01:00", "2026-12-28T21:00:00.123456Z", "2026-12-28 21:00:00.123456+00", "2026-12-28T15:30:00.123456-0530"]) assert.equal(micros(z), micros(at("123456"))); });
test("a Date alone would have got it wrong", () => assert.equal(+new Date(at("500002")), +new Date(at("500003"))));
