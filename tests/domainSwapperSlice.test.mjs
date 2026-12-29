import assert from "node:assert/strict"
import { test } from "node:test"

import reducer, {
  addDomain,
  removeDomain
} from "../components/domainSwapperSlice.ts"

test("adding an exact duplicate keeps the existing entry and its id", () => {
  const initial = reducer(undefined, addDomain("example.com"))
  const next = reducer(initial, addDomain("example.com"))
  assert.deepEqual(next.domainsList, initial.domainsList)
})

test("distinct hostnames and ports can all be added", () => {
  let state = reducer(undefined, addDomain("example.com"))
  for (const domain of [
    "www.example.com",
    "example.com:3000",
    "example.com:4000"
  ]) {
    state = reducer(state, addDomain(domain))
  }
  assert.deepEqual(
    state.domainsList.map(({ domain }) => domain),
    ["example.com", "www.example.com", "example.com:3000", "example.com:4000"]
  )
})

test("removing a domain allows it to be added again", () => {
  const initial = reducer(undefined, addDomain("example.com"))
  const removed = reducer(initial, removeDomain(initial.domainsList[0].id))
  const next = reducer(removed, addDomain("example.com"))
  assert.equal(next.domainsList.length, 1)
  assert.equal(next.domainsList[0].domain, "example.com")
})

test("existing duplicate entries are preserved, while new duplicates are blocked", () => {
  const initial = {
    domainsList: [
      { id: "first", domain: "example.com" },
      { id: "second", domain: "example.com" }
    ]
  }
  assert.deepEqual(reducer(initial, addDomain("example.com")), initial)
})
