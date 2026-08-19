/**
 * Format number to Chilean Pesos (CLP) currency format: e.g. $14.990
 */
export function formatCLP(amount) {
  if (typeof amount !== 'number') {
    amount = Number(amount) || 0;
  }
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate cuotas in CLP (e.g. 6 cuotas de $X sin interés)
 */
export function calculateCuotas(amount, cuotas = 6) {
  const cuotaAmount = Math.round(amount / cuotas);
  return {
    cuotas,
    cuotaFormatted: formatCLP(cuotaAmount),
    totalFormatted: formatCLP(amount)
  };
}

/**
 * Calculate discount percentage
 */
export function calculateDiscount(originalPrice, salePrice) {
  if (!originalPrice || !salePrice || originalPrice <= salePrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}
