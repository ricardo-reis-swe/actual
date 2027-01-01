// Size rules for the Y axis on dashboard cards. Like the X axis, it has to give
// way before it squeezes out the chart.

// Smaller than the full report so the labels leave more room for the chart
export const COMPACT_Y_AXIS_FONT_SIZE = 11;

// Just over half a label's height, so the outermost labels have room to show
export const COMPACT_Y_AXIS_LABEL_OVERHANG = 8;

// Below these the axis would take a large share of the chart
const MIN_CHART_WIDTH_FOR_Y_AXIS = 200;
const MIN_CHART_HEIGHT_FOR_Y_AXIS = 120;

// Rough width of one digit at the compact font size
const DIGIT_WIDTH = 6.5;

// Space between the labels and the chart
const LABEL_GAP = 4;

export function hasRoomForCompactYAxis(
  chartWidth: number,
  chartHeight: number,
) {
  return (
    chartWidth >= MIN_CHART_WIDTH_FOR_Y_AXIS &&
    chartHeight >= MIN_CHART_HEIGHT_FOR_Y_AXIS
  );
}

// The chart measures the real width itself, but only after it has rendered
export function estimateCompactYAxisWidth(longestLabel: string) {
  return longestLabel.length * DIGIT_WIDTH + LABEL_GAP;
}
