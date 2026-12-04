export const PC_SLOTS = [
  { id: 'cpu', label: 'Processor' },
  { id: 'motherboard', label: 'Motherboard' },
  { id: 'ram', label: 'Memory' },
  { id: 'gpu', label: 'Graphics card' },
  { id: 'cooler', label: 'Cooler' },
  { id: 'storage', label: 'Storage' },
  { id: 'psu', label: 'Power supply' },
];

export const PC_PARTS = {
  cpu: [
    {
      id: 'cpu-corex-14500',
      slot: 'cpu',
      brand: 'COREX',
      name: 'Corex S 14500',
      specs: ['Socket V7', '14 Cores', '65W TDP'],
      socket: 'Socket V7',
      watts: 65,
      price: 22900,
      stock: 42,
    },
    {
      id: 'cpu-corex-14900k',
      slot: 'cpu',
      brand: 'COREX',
      name: 'Corex X 14900K',
      specs: ['Socket V7', '24 Cores', '125W TDP'],
      socket: 'Socket V7',
      watts: 125,
      price: 54900,
      stock: 18,
    },
    {
      id: 'cpu-ryzen-9700x',
      slot: 'cpu',
      brand: 'SOLARIS',
      name: 'Solaris R7 9700X',
      specs: ['Socket AM5', '8 Cores', '88W TDP'],
      socket: 'Socket AM5',
      watts: 88,
      price: 33900,
      stock: 27,
    },
    {
      id: 'cpu-ryzen-9950x',
      slot: 'cpu',
      brand: 'SOLARIS',
      name: 'Solaris R9 9950X',
      specs: ['Socket AM5', '16 Cores', '170W TDP'],
      socket: 'Socket AM5',
      watts: 170,
      price: 62900,
      stock: 11,
    },
  ],
  motherboard: [
    {
      id: 'mb-vertex-v650',
      slot: 'motherboard',
      brand: 'VERTEX',
      name: 'VERTEX V650 Micro',
      specs: ['Socket V7', 'DDR5', 'Micro-ATX'],
      socket: 'Socket V7',
      ramType: 'DDR5',
      watts: 45,
      price: 13900,
      stock: 60,
    },
    {
      id: 'mb-vertex-z790',
      slot: 'motherboard',
      brand: 'VERTEX',
      name: 'VERTEX Z790 Obsidian',
      specs: ['Socket V7', 'DDR5', 'ATX'],
      socket: 'Socket V7',
      ramType: 'DDR5',
      watts: 55,
      price: 26900,
      stock: 24,
    },
    {
      id: 'mb-aether-b650',
      slot: 'motherboard',
      brand: 'AETHER',
      name: 'Aether B650 Pro',
      specs: ['Socket AM5', 'DDR5', 'ATX'],
      socket: 'Socket AM5',
      ramType: 'DDR5',
      watts: 50,
      price: 18900,
      stock: 35,
    },
    {
      id: 'mb-kinetix-h610',
      slot: 'motherboard',
      brand: 'KINETIX',
      name: 'Kinetix H610 Legacy',
      specs: ['Socket V7', 'DDR4', 'Micro-ATX'],
      socket: 'Socket V7',
      ramType: 'DDR4',
      watts: 40,
      price: 9900,
      stock: 19,
    },
  ],
  ram: [
    {
      id: 'ram-nexora-32-d5',
      slot: 'ram',
      brand: 'NEXORA',
      name: 'Vortex RGB 32GB (2×16)',
      specs: ['DDR5', '6000 MHz', 'CL30'],
      ramType: 'DDR5',
      sticks: 2,
      watts: 12,
      price: 11900,
      stock: 52,
    },
    {
      id: 'ram-nexora-64-d5',
      slot: 'ram',
      brand: 'NEXORA',
      name: 'Vortex Pro 64GB (4×16)',
      specs: ['DDR5', '6400 MHz', 'CL32'],
      ramType: 'DDR5',
      sticks: 4,
      watts: 22,
      price: 23900,
      stock: 16,
    },
    {
      id: 'ram-kinetix-32-d4',
      slot: 'ram',
      brand: 'KINETIX',
      name: 'Pulse DDR4 32GB (2×16)',
      specs: ['DDR4', '3600 MHz', 'CL18'],
      ramType: 'DDR4',
      sticks: 2,
      watts: 10,
      price: 6900,
      stock: 44,
    },
  ],
  gpu: [
    {
      id: 'gpu-nexora-4070s',
      slot: 'gpu',
      brand: 'NEXORA',
      name: 'RTX 4070 Super Aero',
      specs: ['12GB GDDR6X', 'Dual-Slot', '220W TDP'],
      watts: 220,
      price: 58900,
      stock: 22,
    },
    {
      id: 'gpu-solaris-5080',
      slot: 'gpu',
      brand: 'SOLARIS',
      name: 'RTX 5080 Obsidian OC',
      specs: ['16GB GDDR7', 'Triple-Fan', '340W TDP'],
      watts: 340,
      price: 114900,
      stock: 9,
    },
    {
      id: 'gpu-aether-4060',
      slot: 'gpu',
      brand: 'AETHER',
      name: 'RTX 4060 Compact',
      specs: ['8GB GDDR6', 'Dual-Fan', '115W TDP'],
      watts: 115,
      price: 29900,
      stock: 47,
    },
  ],
  cooler: [
    {
      id: 'cool-nexora-aio360',
      slot: 'cooler',
      brand: 'NEXORA',
      name: 'CryoLoop 360 AIO',
      specs: ['360mm Liquid', 'Infinity RGB', 'Quiet'],
      coolerType: 'aio',
      watts: 18,
      price: 14900,
      stock: 31,
    },
    {
      id: 'cool-vertex-air',
      slot: 'cooler',
      brand: 'VERTEX',
      name: 'Vertex Dual-Tower Air',
      specs: ['Dual 120mm', '6 Heatpipes', '240W'],
      coolerType: 'air',
      watts: 10,
      price: 5900,
      stock: 54,
    },
  ],
  storage: [
    {
      id: 'st-nexora-2tb',
      slot: 'storage',
      brand: 'NEXORA',
      name: 'HyperNVMe 2TB Gen5',
      specs: ['M.2 NVMe', '12,000 MB/s', 'Heatsink'],
      watts: 8,
      price: 16900,
      stock: 38,
    },
    {
      id: 'st-aether-1tb',
      slot: 'storage',
      brand: 'AETHER',
      name: 'Aether Flash 1TB Gen4',
      specs: ['M.2 NVMe', '7,400 MB/s', 'Low Power'],
      watts: 5,
      price: 7900,
      stock: 64,
    },
  ],
  psu: [
    {
      id: 'psu-kinetix-500',
      slot: 'psu',
      brand: 'KINETIX',
      name: 'Kinetix Core 500W',
      specs: ['500W', '80+ Bronze', 'Semi-Mod'],
      capacityWatts: 500,
      watts: 0,
      price: 4900,
      stock: 33,
    },
    {
      id: 'psu-nexora-750',
      slot: 'psu',
      brand: 'NEXORA',
      name: 'Nexora Volt 750W Gold',
      specs: ['750W', '80+ Gold', 'Full Modular'],
      capacityWatts: 750,
      watts: 0,
      price: 9900,
      stock: 29,
    },
    {
      id: 'psu-nexora-1000',
      slot: 'psu',
      brand: 'NEXORA',
      name: 'Nexora Titan 1000W',
      specs: ['1000W', '80+ Platinum', 'ATX 3.1'],
      capacityWatts: 1000,
      watts: 0,
      price: 16900,
      stock: 14,
    },
  ],
};

/**
 * Evaluates power draw and hardware compatibility across all selected PC parts.
 */
export function evaluateBuild(selected) {
  const partsList = Object.values(selected).filter(Boolean);
  const baseSystemWatts = partsList.length > 0 ? 35 : 0;
  const totalWatts =
    baseSystemWatts +
    partsList.reduce((sum, part) => sum + (part.watts || 0), 0);

  const recommendedPsuWatts = totalWatts > 0 ? Math.ceil((totalWatts * 1.2) / 50) * 50 : 0;

  const issues = [];
  const invalidSlots = new Set();

  const { cpu, motherboard, ram, psu } = selected;

  // 1. CPU Socket vs Motherboard Socket
  if (cpu && motherboard && cpu.socket !== motherboard.socket) {
    issues.push(
      `Socket mismatch: ${cpu.name} (${cpu.socket}) is incompatible with ${motherboard.name} (${motherboard.socket}).`
    );
    invalidSlots.add('cpu');
    invalidSlots.add('motherboard');
  }

  // 2. RAM Type vs Motherboard RAM support
  if (ram && motherboard && ram.ramType !== motherboard.ramType) {
    issues.push(
      `Memory mismatch: ${ram.name} (${ram.ramType}) does not fit ${motherboard.name} (${motherboard.ramType} only).`
    );
    invalidSlots.add('ram');
    invalidSlots.add('motherboard');
  }

  // 3. PSU Capacity vs Estimated Build Power Draw
  if (psu && totalWatts > 0 && psu.capacityWatts < recommendedPsuWatts) {
    issues.push(
      `Insufficient power supply: Build draws ~${totalWatts}W (recommended ${recommendedPsuWatts}W+), but ${psu.name} is rated for ${psu.capacityWatts}W.`
    );
    invalidSlots.add('psu');
  }

  const partsTotal = partsList.reduce((sum, p) => sum + p.price, 0);
  // 4% bundle build adjustment once 3+ parts are chosen
  const buildAdjustment = partsList.length >= 3 ? Math.round(partsTotal * 0.04) : 0;
  const finalPrice = Math.max(0, partsTotal - buildAdjustment);

  return {
    partsList,
    totalWatts,
    recommendedPsuWatts,
    issues,
    invalidSlots,
    isCompatible: issues.length === 0,
    partsTotal,
    buildAdjustment,
    finalPrice,
  };
}
