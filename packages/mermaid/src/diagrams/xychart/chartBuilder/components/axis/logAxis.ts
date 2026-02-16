import type { ScaleLogarithmic } from 'd3';
import { scaleLog } from 'd3';
import type { TextDimensionCalculator } from '../../textDimensionCalculator.js';
import { BaseAxis } from './baseAxis.js';
import type { XYChartAxisThemeConfig, XYChartAxisConfig } from '../../interfaces.js';

export class LogAxis extends BaseAxis {
  private scale: ScaleLogarithmic<number, number>;
  private domain: [number, number];

  constructor(
    axisConfig: XYChartAxisConfig,
    axisThemeConfig: XYChartAxisThemeConfig,
    domain: [number, number],
    title: string,
    textDimensionCalculator: TextDimensionCalculator
  ) {
    super(axisConfig, title, textDimensionCalculator, axisThemeConfig);
    // Log scale domain must not include 0
    this.domain = [Math.max(domain[0], 1e-10), domain[1]];
    this.scale = scaleLog().domain(this.domain).range(this.getRange());
  }

  getTickValues(): (string | number)[] {
    return this.scale.ticks();
  }

  recalculateScale(): void {
    const domain = [...this.domain];
    if (this.axisPosition === 'left') {
      domain.reverse();
    }
    this.scale = scaleLog().domain(domain).range(this.getRange());
  }

  getScaleValue(value: number): number {
    return this.scale(Math.max(value, 1e-10));
  }
}
