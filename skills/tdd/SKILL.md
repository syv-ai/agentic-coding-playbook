---
name: tdd
description: Test-driven development with a red-green-refactor loop and tracer-bullet vertical slices, testing behaviour through public interfaces rather than implementation. Use when implementing a feature or bugfix that has a testable seam, when the user mentions TDD, red-green-refactor or test-first, or wants integration-style tests.
---

# Test-Driven Development

Write one failing test, watch it fail for the right reason, write the least code that makes it pass, refactor while green, repeat. A test you never saw fail might not test anything.

Tests describe behaviour through the public interface. "User can check out with a valid cart" survives a rewrite of the internals; "checkout calls paymentService.process" does not.

## When it fits

Use it for behaviour changes that have a seam you can test: new features, bug fixes, refactors that must not change behaviour.

Skip it, and say so in one line, for throwaway prototypes, configuration, generated code, and small fixes already covered by an existing test (run that test before and after). If the change fits in one sentence, the planning below is one sentence too.

## Plan (scaled to the task)

Determine these from the request, requirements and existing code before writing code. Resolve routine technical choices yourself; ask only when intended behaviour, scope or a consequential trade-off remains unclear:

- The interface change: what callers will see and use.
- The behaviours worth testing, in priority order. You cannot test everything; favour critical paths and logic that is easy to get wrong.
- Where the seam is. Prefer the highest seam that exercises the real behaviour, and small interfaces with deep implementations. Give each proposed seam a one-line note on what it catches and what it misses, so the choice between seams isn't a guess.

Use the project's own vocabulary for test names and interfaces. If the project records decisions (ADRs, a glossary), respect them.

## The loop

**Vertical slices.** One test, then the code for it, then the next test. Writing every test first produces tests of imagined behaviour and locks in a structure before you understand the problem.

1. **Red.** Write one small test for one behaviour, with a name that states the behaviour. Run it. It should *fail*, not error, and fail because the behaviour is missing. If it passes already, it tests existing behaviour; fix the test. If it errors, fix the error and rerun until it fails correctly.
2. **Green.** Write the simplest code that passes. No extra features, no refactoring of neighbouring code. Run it, then the tests around the code you changed; the output should be clean. The full suite runs when the task is done.
3. **Refactor.** Only while green. Remove duplication, improve names, and deepen modules by moving complexity behind a smaller interface. Keep tests passing and add no behaviour.
4. Pick the next behaviour.

## If code came before the test

Don't bolt on a test that merely passes. Write the test that would have caught the missing behaviour, check it fails with the new code reverted or stubbed out, and passes with it restored. If you can't make the test fail, it isn't testing that code.

## Good tests

- **One behaviour each,** named for the behaviour, through the public interface. A test that breaks on a refactor with no behaviour change was testing implementation.
- **Names its break.** Before writing the body, name the production change that would make the test fail, and check it would be a bug rather than a deliberate decision.
- **Expected values come from somewhere else.** Use literals or worked examples from the spec or by hand, not values computed the way the code computes them.
- **Real code over mocks.** Mock only at system boundaries you don't control (network, time, randomness, third-party services), and take what a mock returns from a recorded response or the dependency's docs or types, not from imagination.

Read [tests.md](tests.md) when a test passes too easily or you're unsure it can fail (tautologies, change detectors, the mutation check), and [mocking.md](mocking.md) before adding a mock.

A test that is hard to write is a finding about the design: huge setup means the interface asks too much of callers, and mocks everywhere mean the code creates its own dependencies. Fix the interface before the test.

## Before calling it done

- Each new behaviour has a test you watched fail for the expected reason.
- The project's full test command passes and the output is clean. Report every failure by name, including ones you didn't cause.
- Edge cases and error paths that matter to callers are covered, and nothing tests a case that cannot happen.

Show the command and its output rather than asserting the tests pass. When a test exposes a bug whose cause isn't obvious, switch to **systematic-debugging** to find the root cause before fixing.
