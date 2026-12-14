# Mocking

## Where mocks belong

At system boundaries you don't control: external APIs, time and randomness, and databases or the file system when a test instance isn't practical. Mocking your own modules checks the wiring you wrote, not the behaviour callers rely on.

## Designing boundaries that are easy to mock

Pass dependencies in (see [interface-design.md](interface-design.md)), and:

**Prefer one function per operation over a generic fetcher.** Each mock then returns one known shape, with no branching in test setup.

```typescript
// Each operation mocks independently
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch('/orders', { method: 'POST', body: data }),
};

// Mocking this needs conditional logic inside the mock
const api = {
  fetch: (endpoint, options) => fetch(endpoint, options),
};
```

## Common mistakes

**Asserting on the mock.** `expect(screen.getByTestId('sidebar-mock')).toBeInTheDocument()` proves the mock rendered. Test the real component, or assert on the behaviour of the unit under test with the mock present.

**Test-only methods in production code.** A `destroy()` that only tests call looks like real API and can be called by accident. Put cleanup in test utilities instead, and check the class actually owns the resource.

**Mocking without knowing what the real thing does.** Mocking a high-level method can remove a side effect the test depends on, such as a config write, so the test passes or fails for the wrong reason. Run the test against the real implementation first, see what it needs, then mock the slow or external part at the lowest level that works.

**Incomplete mock data.** A response mocked with only the fields this test reads hides assumptions; downstream code that reads `metadata.requestId` fails only in production. Mirror the real response shape, using the API's documentation or a captured example.

**Mock drift.** A boundary mock returns, raises or writes something the real dependency never would, so the test passes against behaviour that doesn't exist. Take the mock's behaviour from an independent source: a recorded response, the dependency's docs or types, a contract test.

**Mocks that outgrow the test.** When setup is longer than the test, or the mock needs methods the real component has, ask whether a test with real components would be simpler. It often is.
