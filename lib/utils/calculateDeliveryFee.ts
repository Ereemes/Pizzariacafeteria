const neighborhoodFees: Record<string, number> = {
  'vila ema': 5,
  'jardim apolo': 5,
  'jardim aquarius': 7,
  'centro': 8,
  'jardim satélite': 7,
  'urbanova': 10,
  'bosque dos eucaliptos': 6,
  'parque residencial aquarius': 8,
  'campo dos alemães': 9,
  'jardim das industrias': 9,
  'vila industrial': 8,
  'jardim esplanada': 7,
  'vila branca': 6,
  'jardim paulista': 8,
  'parque industrial': 10,
  'chácaras reunidas': 12,
  'eugênio de melo': 15,
  'são francisco xavier': 15,
}

export function calculateDeliveryFee(neighborhood: string): number {
  const normalized = neighborhood.toLowerCase().trim()
  return neighborhoodFees[normalized] ?? 10
}
