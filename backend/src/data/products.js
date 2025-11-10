const products = [
  {
    id: 'p-aurora-lamp',
    name: 'Aurora Smart Lamp',
    shortDescription: 'Adaptive lighting ecosystem with ambient sensors.',
    description:
      'Transform your space with the Aurora Smart Lamp. Crafted from anodized aluminum and organic linen, it adapts to your routine with ambient light sensors and full-spectrum LEDs. Connect via Wi-Fi or Bluetooth to sync scenes with your workday, evenings, and downtime.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80',
    category: 'Lifestyle',
    sku: 'AUR-LAMP-01',
    highlights: ['16M color scenes', 'Wi-Fi + Bluetooth LE', 'Voice assistant ready'],
    stock: 42,
  },
  {
    id: 'p-coast-headphones',
    name: 'Coast Wireless Headphones',
    shortDescription: 'Studio-grade audio with hybrid noise cancellation.',
    description:
      'Coast Wireless delivers an elevated listening experience with aptX HD, memory foam ear cups, and an intuitive touch dial. Switch between devices seamlessly and enjoy 35 hours of playback on a single charge.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=900&q=80',
    category: 'Audio',
    sku: 'CST-HEAD-02',
    highlights: ['Hybrid ANC', '35-hour battery life', 'Multi-device pairing'],
    stock: 57,
  },
  {
    id: 'p-loom-backpack',
    name: 'Loom Modular Backpack',
    shortDescription: 'Weatherproof daily carry with modular compartments.',
    description:
      'The Loom backpack is built for workflows that move. Configure the modular interior to fit your laptop, camera gear, and daily essentials. Crafted with recycled nylon and welded seams for total weather resistance.',
    price: 168,
    image: 'https://images.unsplash.com/photo-1511558157420-0e5ee5727a28?auto=format&fit=crop&w=900&q=80',
    category: 'Accessories',
    sku: 'LOM-BACK-03',
    highlights: ['Modular interior', 'Recycled materials', 'Lifetime warranty'],
    stock: 33,
  },
  {
    id: 'p-horizon-monitor',
    name: 'Horizon Ultra Monitor 32"',
    shortDescription: '4K IPS display calibrated for creative teams.',
    description:
      'Horizon Ultra pairs color-accurate IPS technology with HDR600 brightness and a near-borderless frame. Switch between dedicated profiles for editing, development, and presentation with a single button.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1587614382346-4ec892f9aca3?auto=format&fit=crop&w=900&q=80',
    category: 'Workspace',
    sku: 'HRZ-MON-32',
    highlights: ['99% DCI-P3', 'Thunderbolt 4 hub', 'Ergonomic stand'],
    stock: 18,
  },
  {
    id: 'p-pulse-smartwatch',
    name: 'Pulse S4 Smartwatch',
    shortDescription: 'Holistic wellness tracking with AMOLED display.',
    description:
      'Monitor vitals, sleep stages, and training sessions with the Pulse S4. The titanium alloy case and sapphire glass deliver daily durability while maintaining a refined aesthetic for any occasion.',
    price: 329,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
    category: 'Wearables',
    sku: 'PLS-WATCH-04',
    highlights: ['AMOLED always-on display', 'Titanium alloy case', '7-day battery'],
    stock: 51,
  },
  {
    id: 'p-nova-speaker',
    name: 'Nova Field Speaker',
    shortDescription: 'Rugged portable speaker with spatial audio.',
    description:
      'Built for both indoor clarity and outdoor projection, the Nova Field speaker uses spatial audio processing and dual passive radiators. The IP67 build survives dust, drops, and splashes with ease.',
    price: 219,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    category: 'Audio',
    sku: 'NVA-SPK-05',
    highlights: ['Spatial audio mode', 'IP67 durability', 'USB-C quick charge'],
    stock: 64,
  },
  {
    id: 'p-axis-desk',
    name: 'Axis Sit-Stand Desk',
    shortDescription: 'Programmable standing desk with cable management.',
    description:
      'Axis keeps your workspace organized with hidden channels for cables, dual USB-C hubs, and whisper-quiet lifts. Save up to four height presets to switch positions throughout the day.',
    price: 549,
    image: 'https://images.unsplash.com/photo-1522199992901-92c3a73d0e47?auto=format&fit=crop&w=900&q=80',
    category: 'Workspace',
    sku: 'AXS-DESK-06',
    highlights: ['Dual motor lift', 'Cable management tray', 'Solid oak surface'],
    stock: 27,
  },
  {
    id: 'p-orbit-mouse',
    name: 'Orbit Precision Mouse',
    shortDescription: 'Ergonomic input tailored for creators and coders.',
    description:
      'Orbit offers six programmable inputs, adaptive DPI switching, and a premium magnesium shell. Recharge via USB-C and enjoy up to 60 days of use with fast 5-minute top-ups.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1589561084283-930aa7b1ce50?auto=format&fit=crop&w=900&q=80',
    category: 'Accessories',
    sku: 'ORB-MSE-07',
    highlights: ['Adaptive DPI', 'Magnesium frame', '60-day battery'],
    stock: 72,
  },
]

export default products

