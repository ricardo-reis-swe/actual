import { describe, expect, it } from 'vitest';

import {
  estimateCompactYAxisWidth,
  hasRoomForCompactYAxis,
} from './compactYAxis';

describe('compactYAxis', () => {
  it('shows the axis when the card is large enough', () => {
    expect(hasRoomForCompactYAxis(300, 200)).toBe(true);
  });

  it('hides the axis on narrow or short cards', () => {
    expect(hasRoomForCompactYAxis(130, 200)).toBe(false);
    expect(hasRoomForCompactYAxis(300, 80)).toBe(false);
  });

  it('reserves more width for longer labels', () => {
    expect(estimateCompactYAxisWidth('1,000,000')).toBeGreaterThan(
      estimateCompactYAxisWidth('100'),
    );
  });
});
