// Verified Unsplash image URLs (all IDs confirmed 200 OK)
const u = (id: string, w = 500, h = 375) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`

// ─── VERIFIED IDs ────────────────────────────────────────────────────────────
// pizza artesanal com manjericão
const PIZZA_MARGHERITA  = '1565299624946-b28f40a0ae38'
// pizza com cobertura abundante
const PIZZA_COBERTA     = '1574071318508-1cdbab80d002'
// pizza napolitana overhead
const PIZZA_NAPOLITANA  = '1548369937-47519962c11a'
// pizza em fatias
const PIZZA_FATIAS      = '1513104890138-7c749659a591'
// pizza com variados toppings
const PIZZA_TOPPINGS    = '1555243896-c709bfa0b564'
// sobremesa / bolo com ganache
const SOBREMESA_BOLO    = '1578985545062-69928b1d9587'
// sobremesa / torta caramelada
const SOBREMESA_TORTA   = '1603569283847-aa295f0d016a'
// pancake / sobremesa leve
const SOBREMESA_LEVE    = '1567620905732-2d1ec7ab7445'
// café espresso na xícara
const CAFE_ESPRESSO     = '1509042239860-f550ce710b93'
// latte art / cappuccino
const CAFE_LATTE        = '1461023058943-07fcbe16d735'
// café coado e croissant
const CAFE_COADO        = '1506084868230-bb9d95c24759'
// latte cremoso
const CAFE_CREMOSO      = '1593504049359-74330189a345'
// croissant dourado
const PADARIA_CROISSANT = '1555507036-ab1f4038808a'
// pão artesanal / cesta
const PADARIA_PAO       = '1542314831-068cd1dbfeeb'
// donut / confeitaria
const PADARIA_DOCE      = '1464093515883-ec948246accb'
// ovos mexidos
const PADARIA_OVOS      = '1482049016688-2d3e1b311543'
// bebidas frias coloridas
const BEBIDA_COLORIDA   = '1553361371-9b22f78e8b1d'
// cerveja long neck
const BEBIDA_CERVEJA    = '1558642452-9d2a7deb7f62'
// suco laranja / frutas
const BEBIDA_SUCO       = '1600271886742-f049cd451bba'
// interior restaurante aconchegante
const AMBIENTE_REST     = '1517248135467-4c7edcad34c4'

// ─── EXPORT ──────────────────────────────────────────────────────────────────
export const img = {
  pizza: {
    margherita:     u(PIZZA_MARGHERITA),
    calabresa:      u(PIZZA_COBERTA),
    portuguesa:     u(PIZZA_FATIAS),
    napolitana:     u(PIZZA_NAPOLITANA),
    palmito:        u(PIZZA_TOPPINGS),
    modaCasa:       u(PIZZA_COBERTA),
    frangoCatupiry: u(PIZZA_NAPOLITANA),
    quatroQueijos:  u(PIZZA_MARGHERITA),
    parma:          u(PIZZA_FATIAS),
    pepperoni:      u(PIZZA_COBERTA),
  },
  doce: {
    chocoMorango: u(SOBREMESA_BOLO),
    brigBranco:   u(SOBREMESA_LEVE),
    banoffee:     u(SOBREMESA_TORTA),
  },
  cafe: {
    espresso:          u(CAFE_ESPRESSO),
    espressoDuplo:     u(CAFE_ESPRESSO),
    cafCoado:          u(CAFE_COADO),
    cappuccino:        u(CAFE_LATTE),
    cappuccinoG:       u(CAFE_LATTE),
    cappuccinoCremoso: u(CAFE_CREMOSO),
    cappuccinoCremosoG:u(CAFE_CREMOSO),
    mocha:             u(CAFE_CREMOSO),
    mochaGelado:       u(CAFE_CREMOSO),
    macchiato:         u(CAFE_ESPRESSO),
    latteQuente:       u(CAFE_LATTE),
    latteGelado:       u(CAFE_LATTE),
    latteBaunilha:     u(CAFE_LATTE),
    americano:         u(CAFE_COADO),
    cafeLeite:         u(CAFE_COADO),
    chocoQuente:       u(CAFE_CREMOSO),
    chocoGelado:       u(CAFE_CREMOSO),
    sodaItaliana:      u(BEBIDA_COLORIDA),
    cha:               u(CAFE_COADO),
    iogurte:           u(SOBREMESA_LEVE),
    chantilly:         u(SOBREMESA_LEVE),
  },
  paes: {
    paoManteiga:   u(PADARIA_PAO),
    paoQueijo:     u(PADARIA_PAO),
    croissant:     u(PADARIA_CROISSANT),
    croissantG:    u(PADARIA_CROISSANT),
    boloFatia:     u(SOBREMESA_BOLO),
    cesta:         u(PADARIA_PAO),
    cestaDoce:     u(PADARIA_DOCE),
    ovosMexidos:   u(PADARIA_OVOS),
    ovosMexidosEsp:u(PADARIA_OVOS),
  },
  sobremesas: {
    tortaHolandesa:  u(SOBREMESA_TORTA),
    pannaCotta:      u(SOBREMESA_LEVE),
    pudim:           u(SOBREMESA_BOLO),
    brownie:         u(SOBREMESA_BOLO),
    petitGateau:     u(SOBREMESA_TORTA),
    petitDoceLeite:  u(SOBREMESA_TORTA),
  },
  bebidas: {
    refrigerante: u(BEBIDA_COLORIDA),
    agua:         u(BEBIDA_COLORIDA),
    cerveja:      u(BEBIDA_CERVEJA),
    suco:         u(BEBIDA_SUCO),
    sucoJarra:    u(BEBIDA_SUCO),
  },
  ambiente: {
    hero:      u(PIZZA_FATIAS, 1920, 1080),
    heroOverlay: u(PIZZA_NAPOLITANA, 1920, 1080),
    interior:  u(AMBIENTE_REST, 1200, 800),
    pizza1:    u(PIZZA_MARGHERITA, 800, 600),
    pizza2:    u(PIZZA_COBERTA, 800, 600),
    pizza3:    u(PIZZA_NAPOLITANA, 800, 600),
    cafe1:     u(CAFE_LATTE, 800, 600),
    cafe2:     u(CAFE_COADO, 800, 600),
    ingredientes: u(PIZZA_MARGHERITA, 800, 600),
    forno:     u(PIZZA_FATIAS, 800, 600),
    ambiente:  u(AMBIENTE_REST, 800, 600),
    gallery: [
      u(PIZZA_MARGHERITA, 600, 400),
      u(PIZZA_COBERTA, 600, 400),
      u(CAFE_LATTE, 600, 400),
      u(PADARIA_CROISSANT, 600, 400),
      u(PIZZA_FATIAS, 600, 400),
      u(AMBIENTE_REST, 600, 400),
    ],
  },
}
