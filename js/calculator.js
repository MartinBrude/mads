/**
 * Mads — Interactive Pilot Pricing Estimator
 * Base fee: USD 100/mo (50% OFF = USD 50/mo during 60-day pilot)
 * + 15% of monthly ad spend above USD 100.
 */

const BASE_STANDARD = 100;
const BASE_PILOT = 50;
const VARIABLE_THRESHOLD = 100;
const VARIABLE_RATE = 0.15;

function formatUsd(amount) {
  return `USD ${Math.round(amount)}`;
}

export function initCalculator() {
  const slider = document.getElementById('ad-spend-slider');
  const spendOut = document.getElementById('ad-spend-value');
  const pilotOut = document.getElementById('calc-pilot-fee');
  const standardOut = document.getElementById('calc-standard-fee');
  const variableNote = document.getElementById('calc-variable-note');

  if (!slider || !spendOut || !pilotOut || !standardOut) return;

  const update = () => {
    const spend = Number(slider.value) || 100;
    const excess = Math.max(0, spend - VARIABLE_THRESHOLD);
    const variableFee = excess * VARIABLE_RATE;

    const pilotTotal = BASE_PILOT + variableFee;
    const standardTotal = BASE_STANDARD + variableFee;

    spendOut.textContent = formatUsd(spend);
    pilotOut.textContent = `${formatUsd(pilotTotal)} / mes`;
    standardOut.textContent = `${formatUsd(standardTotal)} / mes`;

    if (variableNote) {
      const varPart =
        excess > 0
          ? `Incluye ${formatUsd(variableFee)} (15% sobre ${formatUsd(excess)} excedentes). `
          : 'Sin comisión variable hasta USD 100. ';
      variableNote.textContent =
        `${varPart}Solo honorarios de gestión: los ${formatUsd(spend)} de publicidad se abonan aparte directo a Google.`;
    }

    const min = Number(slider.min) || 100;
    const max = Number(slider.max) || 1000;
    const pct = ((spend - min) / (max - min)) * 100;
    slider.style.setProperty('--slider-pct', `${pct}%`);
  };

  slider.addEventListener('input', update);
  update();
}
