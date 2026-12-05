import { vi } from "vitest";
import { render, screen, act } from "@testing-library/react";

// Hoisted so these fakes are installed before framer-motion is imported and
// before the component renders. We drive framer-motion's rAF-based frameloop
// manually with a controllable clock so the spring animation is deterministic
// under jsdom (no real display/compositor/real time).
const clock = vi.hoisted(() => {
  let now = 0;
  const performance = globalThis.performance;
  const originalNow = performance.now.bind(performance);
  performance.now = () => now;

  const callbacks: Array<(t: number) => void> = [];
  globalThis.requestAnimationFrame = (cb: FrameRequestCallback) => {
    callbacks.push(cb);
    return 0 as unknown as number;
  };
  globalThis.cancelAnimationFrame = () => {};

  function step() {
    now += 16; // advance simulated time by ~1 frame (16ms)
    const cbs = callbacks.splice(0, callbacks.length);
    act(() => {
      cbs.forEach((cb) => cb(now));
    });
  }

  return { step, reset: () => (now = 0), restore: () => (performance.now = originalNow) };
});

import { StatCounter } from "@/components/stat-counter";

function advance(steps = 200) {
  for (let i = 0; i < steps; i++) {
    clock.step();
  }
}

describe("StatCounter", () => {
  beforeEach(() => {
    clock.reset();
  });

  afterEach(() => {
    clock.restore();
  });

  // The CGPA test runs first so framer-motion's internal frame state is fresh.
  test("CGPA counts up to 9.14 instead of being stuck at 0.00", () => {
    render(<StatCounter end={9.14} suffix="" decimals={2} />);

    // Renders the start value initially
    expect(screen.getByText("0.00")).toBeInTheDocument();

    // After the spring animation completes, it must show the end value
    advance();
    expect(screen.getByText("9.14")).toBeInTheDocument();
  });

  test("renders end value immediately when start equals end", () => {
    render(<StatCounter end={9.14} start={9.14} decimals={2} />);
    expect(screen.getByText("9.14")).toBeInTheDocument();
  });

  test("applies suffix and decimals", () => {
    render(<StatCounter end={1.1} start={1.1} suffix="M+" decimals={1} />);
    expect(screen.getByText("1.1M+")).toBeInTheDocument();
  });
});
