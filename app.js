/* ============================================================================
   BLOCKCRAFT 3D — Pure WebGL Voxel Sandbox PWA (Single-File Engine + UI)
   Zero external libraries • 100% Offline • Desktop & Smartphone
============================================================================ */
(() => {
  'use strict';

  /* -------------------- 1. BLOCKS & PROCEDURAL TEXTURE ATLAS -------------------- */
  const BLOCKS = [
    { id: 0, name: 'Air', cat: 'System', solid: false, transparent: true, hardness: 0, desc: 'Empty space.', use: 'Open sky and caves.' },
    { id: 1, name: 'Grass Block', cat: 'Nature', solid: true, hardness: 0.55, drop: 2, desc: 'Lush green grass over rich brown dirt.', use: 'Surface terrain, gardens, parks, and roofs.' },
    { id: 2, name: 'Dirt', cat: 'Natural', solid: true, hardness: 0.45, desc: 'Soft earthy soil found beneath grass.', use: 'Landscaping, filling holes, and scaffolding.' },
    { id: 3, name: 'Stone', cat: 'Natural', solid: true, hardness: 1.35, drop: 4, desc: 'Solid grey bedrock-layer stone forming mountains and caves.', use: 'Mines into Cobblestone; strong foundations.' },
    { id: 4, name: 'Cobblestone', cat: 'Building', solid: true, hardness: 1.4, desc: 'Rough interlocking stones obtained by mining Stone.', use: 'Castles, fortresses, bridges, and blast-resistant walls.' },
    { id: 5, name: 'Bedrock', cat: 'Natural', solid: true, hardness: -1, desc: 'Indestructible bottom layer of the 3D world.', use: 'Unbreakable boundary (breakable only in Creative).' },
    { id: 6, name: 'Sand', cat: 'Natural', solid: true, gravity: true, hardness: 0.45, desc: 'Fine golden desert sand affected by 3D gravity.', use: 'Beaches, deserts, and gravity traps.' },
    { id: 7, name: 'Gravel', cat: 'Natural', solid: true, gravity: true, hardness: 0.55, desc: 'Loose grey pebbles affected by gravity.', use: 'Rustic paths, roadways, and pit fillers.' },
    { id: 8, name: 'Oak Log', cat: 'Nature', solid: true, hardness: 1.0, desc: 'Sturdy brown tree trunk with bark and top rings.', use: 'Cabin pillars, timber frames, and rustic houses.' },
    { id: 9, name: 'Oak Planks', cat: 'Building', solid: true, hardness: 0.85, desc: 'Smooth warm wooden boards crafted from Oak.', use: 'Floors, cozy homes, roofs, and bridges.' },
    { id: 10, name: 'Oak Leaves', cat: 'Nature', solid: true, transparent: true, hardness: 0.25, desc: 'Dense leafy foliage crowning Oak trees.', use: 'Hedges, treehouses, and garden canopies.' },
    { id: 11, name: 'Birch Log', cat: 'Nature', solid: true, hardness: 1.0, desc: 'White-barked trunk with dark horizontal streaks.', use: 'Bright modern cabins and decorative columns.' },
    { id: 12, name: 'Birch Planks', cat: 'Building', solid: true, hardness: 0.85, desc: 'Light pale-cream wooden planks.', use: 'Bright interiors, ceilings, and modern floors.' },
    { id: 13, name: 'Birch Leaves', cat: 'Nature', solid: true, transparent: true, hardness: 0.25, desc: 'Fresh light-green birch tree leaves.', use: 'Landscaping and ornamental gardens.' },
    { id: 14, name: 'Coal Ore', cat: 'Ore', solid: true, hardness: 1.6, desc: 'Stone speckled with dark carbon coal seams.', use: 'Underground mining treasure and cave decoration.' },
    { id: 15, name: 'Iron Ore', cat: 'Ore', solid: true, hardness: 1.9, desc: 'Stone infused with warm metallic iron veins.', use: 'Essential mid-depth survival ore.' },
    { id: 16, name: 'Gold Ore', cat: 'Ore', solid: true, hardness: 2.1, desc: 'Deep stone glittering with golden nuggets.', use: 'Rare treasure rooms and vault accents.' },
    { id: 17, name: 'Diamond Ore', cat: 'Ore', solid: true, hardness: 2.6, desc: 'Rare deep-cave stone holding cyan diamonds.', use: 'Most prized deep-underground survival gem.' },
    { id: 18, name: 'Emerald Ore', cat: 'Ore', solid: true, hardness: 2.5, desc: 'Rare stone embedded with bright green emeralds.', use: 'Trophy rooms and luxury decorative builds.' },
    { id: 19, name: 'Redstone Ore', cat: 'Ore', solid: true, light: 0.45, hardness: 2.0, desc: 'Crimson-speckled ore that emits a faint glow.', use: 'Glowing mine markers and sci-fi halls.' },
    { id: 20, name: 'Lapis Lazuli Ore', cat: 'Ore', solid: true, hardness: 1.9, desc: 'Stone rich with royal-blue mineral crystals.', use: 'Temple accents and enchanting rooms.' },
    { id: 21, name: 'Stone Bricks', cat: 'Building', solid: true, hardness: 1.4, desc: 'Crisply cut grey masonry stone blocks.', use: 'Castles, dungeons, towers, and ruins.' },
    { id: 22, name: 'Bricks', cat: 'Building', solid: true, hardness: 1.35, desc: 'Classic fired red clay bricks with mortar.', use: 'City houses, chimneys, and cozy cottages.' },
    { id: 23, name: 'Sandstone', cat: 'Building', solid: true, hardness: 1.0, desc: 'Compacted golden desert stone.', use: 'Pyramids, temples, and desert forts.' },
    { id: 24, name: 'Glass', cat: 'Building', solid: true, transparent: true, hardness: 0.3, desc: 'Clear framed glass panes you can see through.', use: 'Windows, greenhouses, and underwater domes.' },
    { id: 25, name: 'Obsidian', cat: 'Natural', solid: true, hardness: 4.0, desc: 'Ultra-hard dark purple volcanic glass.', use: 'Blast-proof bunkers and portal frames.' },
    { id: 26, name: 'Clay', cat: 'Natural', solid: true, hardness: 0.55, desc: 'Smooth blue-grey river clay.', use: 'Pottery aesthetics and coastal terrain.' },
    { id: 27, name: 'Snow Block', cat: 'Nature', solid: true, hardness: 0.35, desc: 'Packed pure-white winter snow.', use: 'Igloos, snowmen, and winter villages.' },
    { id: 28, name: 'Ice', cat: 'Nature', solid: true, transparent: true, hardness: 0.45, desc: 'Translucent pale-blue frozen water.', use: 'Frozen ponds, ice palaces, and skylights.' },
    { id: 29, name: 'Cactus', cat: 'Nature', solid: true, hardness: 0.4, desc: 'Spiky green desert plant.', use: 'Desert decoration and perimeter fencing.' },
    { id: 30, name: 'Pumpkin', cat: 'Nature', solid: true, hardness: 0.6, desc: 'Bright orange autumn gourd.', use: 'Farms, harvest displays, and lanterns.' },
    { id: 31, name: 'Bookshelf', cat: 'Decoration', solid: true, hardness: 0.85, desc: 'Oak shelves lined with colorful books.', use: 'Libraries, studies, and cozy interiors.' },
    { id: 32, name: 'Crafting Table', cat: 'Utility', solid: true, hardness: 0.9, desc: 'Classic wooden workbench with gridded top.', use: 'Workshops and survival base centerpieces.' },
    { id: 33, name: 'Furnace', cat: 'Utility', solid: true, hardness: 1.4, desc: 'Stone smelting oven with dark hearth opening.', use: 'Kitchens, blacksmiths, and mining camps.' },
    { id: 34, name: 'Chest', cat: 'Utility', solid: true, hardness: 0.9, desc: 'Sturdy banded wooden storage chest.', use: 'Treasure rooms and base interior details.' },
    { id: 35, name: 'Torch', cat: 'Lighting', solid: false, transparent: true, light: 1.0, hardness: 0.1, desc: 'Bright flickering light source.', use: 'Illuminate dark caves and nighttime bases.' },
    { id: 36, name: 'Glowstone', cat: 'Lighting', solid: true, light: 1.0, hardness: 0.45, desc: 'Radiant golden crystal block.', use: 'Modern ceilings, streetlamps, and underwater light.' },
    { id: 37, name: 'TNT', cat: 'Interactive', solid: true, hardness: 0.3, desc: 'Explosive red block! Right-click or tap in place mode to blast.', use: 'Fast quarry excavation and cave blasting.' },
    { id: 38, name: 'Water', cat: 'Liquid', solid: false, liquid: true, transparent: true, hardness: -1, desc: 'Swimmable translucent blue water.', use: 'Lakes, pools, moats, and safe landings.' },
    { id: 39, name: 'Lava', cat: 'Liquid', solid: false, liquid: true, light: 1.0, hardness: -1, desc: 'Glowing molten magma — dangerous in Survival!', use: 'Volcanoes, forge lighting, and moat traps.' },
    { id: 40, name: 'White Wool', cat: 'Decoration', solid: true, hardness: 0.5, desc: 'Soft woven white wool.', use: 'Carpets, clouds, sails, and pixel art.' },
    { id: 41, name: 'Red Wool', cat: 'Decoration', solid: true, hardness: 0.5, desc: 'Vibrant crimson woven wool.', use: 'Rugs, roofs, banners, and bright roofs.' },
    { id: 42, name: 'Blue Wool', cat: 'Decoration', solid: true, hardness: 0.5, desc: 'Deep royal-blue woven wool.', use: 'Decorations, flags, and modern builds.' },
    { id: 43, name: 'Gold Block', cat: 'Precious', solid: true, hardness: 2.0, desc: 'Solid gleaming block of pure gold.', use: 'Palaces, statues, and monuments.' },
    { id: 44, name: 'Diamond Block', cat: 'Precious', solid: true, hardness: 2.5, desc: 'Brilliant shimmering cyan diamond block.', use: 'Ultimate trophy architecture.' },
    { id: 45, name: 'Oak Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 0.75, desc: 'Half-height flat wooden plank slab.', use: 'Smooth walkable stairs, patios, shelves, and low roofs.' },
    { id: 46, name: 'Birch Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 0.75, desc: 'Half-height pale birch wood slab.', use: 'Bright staircases, modern ceilings, and trim.' },
    { id: 47, name: 'Stone Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 1.2, desc: 'Smooth half-height cut stone slab.', use: 'Walkways, plazas, bridges, and architectural steps.' },
    { id: 48, name: 'Cobblestone Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 1.25, desc: 'Half-height rough cobblestone slab.', use: 'Castle battlements, rustic paths, and fortress stairs.' },
    { id: 49, name: 'Stone Brick Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 1.25, desc: 'Half-height carved stone masonry slab.', use: 'Grand staircases, temple floors, and trims.' },
    { id: 50, name: 'Brick Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 1.2, desc: 'Half-height fired red clay brick slab.', use: 'Cottage roofs, garden borders, and brick steps.' },
    { id: 51, name: 'Sandstone Slab', cat: 'Slabs', shape: 'slab', solid: true, transparent: true, hardness: 0.9, desc: 'Half-height golden sandstone slab.', use: 'Desert temple stairs, courtyards, and terraces.' },
    { id: 52, name: 'Stone Pillar', cat: 'Pillars', shape: 'pillar', solid: true, transparent: true, hardness: 1.35, desc: 'Round fluted grey stone column with carved rings.', use: 'Castle halls, bridges, colonnades, and monuments.' },
    { id: 53, name: 'Marble Pillar', cat: 'Pillars', shape: 'pillar', solid: true, transparent: true, hardness: 1.3, desc: 'Round white marble column with classical vertical grooves.', use: 'Palaces, temples, museums, and grand entrances.' },
    { id: 54, name: 'Sandstone Pillar', cat: 'Pillars', shape: 'pillar', solid: true, transparent: true, hardness: 1.0, desc: 'Round carved golden desert stone column.', use: 'Ancient temples, pyramids, and desert arches.' },
    { id: 55, name: 'Oak Round Pillar', cat: 'Pillars', shape: 'pillar', solid: true, transparent: true, hardness: 0.95, desc: 'Cylindrical peeled oak timber post with wood rings.', use: 'Log cabins, porches, pergolas, and docks.' },
    { id: 56, name: 'Birch Round Pillar', cat: 'Pillars', shape: 'pillar', solid: true, transparent: true, hardness: 0.95, desc: 'Cylindrical white birch support post.', use: 'Modern gazebos, bright interiors, and garden posts.' }
  ];

  const BLOCK_MAP = new Map();
  BLOCKS.forEach(b => BLOCK_MAP.set(b.id, b));
  const PLACEABLE_BLOCKS = BLOCKS.filter(b => b.id !== 0);

  function hash2(x, y, s) {
    let n = (x * 374761393 + y * 668265263 + s * 1442695041) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  // Build 16x16 grid of 16x16 tiles = 256x256 Atlas
  const ATLAS_TILES = 16;
  const TILE_PX = 16;
  const atlasCanvas = document.createElement('canvas');
  atlasCanvas.width = ATLAS_TILES * TILE_PX;
  atlasCanvas.height = ATLAS_TILES * TILE_PX;
  const atlasCtx = atlasCanvas.getContext('2d');
  const iconUrls = {};
  // Per-block face tile index: { top, side, bottom }
  const blockFaces = {};

  function drawTileToCanvas(ctx, ox, oy, drawFn) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.clearRect(0, 0, 16, 16);
    drawFn(ctx);
    ctx.restore();
  }

  function fillNoise(ctx, base, pal, seed) {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const r = hash2(x, y, seed);
        ctx.fillStyle = r < 0.52 ? base : pal[Math.floor(r * pal.length) % pal.length];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  function drawOreTile(ctx, col, seed) {
    fillNoise(ctx, '#7d7d7d', ['#6e6e6e', '#8c8c8c', '#636363'], seed);
    const pts = [[3,3],[4,3],[3,4],[10,4],[11,4],[11,5],[6,9],[7,9],[7,10],[12,11],[13,11],[4,12],[5,12]];
    ctx.fillStyle = col;
    pts.forEach(([x, y]) => ctx.fillRect(x, y, 1, 1));
  }

  function drawPlanksTile(ctx, c1, c2, c3, seed) {
    fillNoise(ctx, c1, [c2, c1, c3], seed);
    ctx.fillStyle = c3;
    for (let y = 0; y < 16; y += 4) ctx.fillRect(0, y, 16, 1);
    ctx.fillRect(7, 0, 1, 4); ctx.fillRect(13, 4, 1, 4);
    ctx.fillRect(4, 8, 1, 4); ctx.fillRect(10, 12, 1, 4);
  }

  function drawBlockFace(ctx, id, face) {
    switch (id) {
      case 1: // Grass
        if (face === 'top') {
          fillNoise(ctx, '#5da834', ['#4f942b', '#70ba42', '#448024'], 101);
        } else if (face === 'bottom') {
          fillNoise(ctx, '#866043', ['#755339', '#946b4c', '#694931'], 2);
        } else {
          fillNoise(ctx, '#866043', ['#755339', '#946b4c', '#694931'], 1);
          for (let x = 0; x < 16; x++) {
            const d = 3 + Math.floor(hash2(x, 1, 11) * 3);
            for (let y = 0; y < d; y++) {
              ctx.fillStyle = hash2(x, y, 12) > 0.5 ? '#5da834' : '#4a8c28';
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
        break;
      case 2: fillNoise(ctx, '#866043', ['#755339', '#946b4c', '#694931'], 2); break;
      case 3: fillNoise(ctx, '#7d7d7d', ['#6f6f6f', '#8c8c8c', '#616161'], 3); break;
      case 4:
        fillNoise(ctx, '#7a7a7a', ['#636363', '#8f8f8f', '#525252'], 4);
        ctx.fillStyle = '#474747';
        ctx.fillRect(0, 5, 16, 1); ctx.fillRect(0, 11, 16, 1);
        ctx.fillRect(5, 0, 1, 6); ctx.fillRect(11, 5, 1, 6); ctx.fillRect(3, 11, 1, 5);
        break;
      case 5: fillNoise(ctx, '#333333', ['#1f1f1f', '#4a4a4a', '#141414'], 5); break;
      case 6: fillNoise(ctx, '#dfd39a', ['#d4c687', '#ebe0ab', '#c9ba79'], 6); break;
      case 7: fillNoise(ctx, '#85807c', ['#6e6a67', '#9c9691', '#595553'], 7); break;
      case 8: // Oak Log
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#b8945f', ['#a37f4b', '#c9a670'], 88);
          ctx.strokeStyle = '#634625'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, 14, 14);
          ctx.strokeStyle = '#8c693a'; ctx.lineWidth = 1; ctx.strokeRect(4.5, 4.5, 7, 7);
        } else {
          for (let x = 0; x < 16; x++) {
            const c = x % 3 === 0 ? '#573d20' : (x % 2 === 0 ? '#6e4e2a' : '#7a5730');
            for (let y = 0; y < 16; y++) {
              ctx.fillStyle = hash2(x, y, 8) > 0.78 ? '#473018' : c;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
        break;
      case 9: drawPlanksTile(ctx, '#b58952', '#a37843', '#7a572c', 9); break;
      case 10:
        for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
          const r = hash2(x, y, 10);
          if (r < 0.2) continue;
          ctx.fillStyle = r < 0.5 ? '#2f6e20' : (r < 0.8 ? '#3e852b' : '#539e3b');
          ctx.fillRect(x, y, 1, 1);
        }
        break;
      case 11: // Birch Log
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#d4c298', ['#bfa97c', '#e3d3ab'], 111);
          ctx.strokeStyle = '#d9d9d4'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, 14, 14);
        } else {
          fillNoise(ctx, '#e6e6e1', ['#d9d9d4', '#f2f2ed'], 11);
          ctx.fillStyle = '#333330';
          ctx.fillRect(2, 3, 4, 1); ctx.fillRect(10, 6, 4, 1);
          ctx.fillRect(4, 10, 5, 1); ctx.fillRect(9, 13, 4, 1);
        }
        break;
      case 12: drawPlanksTile(ctx, '#d8c596', '#c9b583', '#a69262', 12); break;
      case 13:
        for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
          const r = hash2(x, y, 13);
          if (r < 0.2) continue;
          ctx.fillStyle = r < 0.5 ? '#558c38' : (r < 0.8 ? '#6da649' : '#82ba5b');
          ctx.fillRect(x, y, 1, 1);
        }
        break;
      case 14: drawOreTile(ctx, '#1e1e1e', 14); break;
      case 15: drawOreTile(ctx, '#d6a485', 15); break;
      case 16: drawOreTile(ctx, '#f2cf3d', 16); break;
      case 17: drawOreTile(ctx, '#3ee8e5', 17); break;
      case 18: drawOreTile(ctx, '#22db5c', 18); break;
      case 19: drawOreTile(ctx, '#e82525', 19); break;
      case 20: drawOreTile(ctx, '#2552d9', 20); break;
      case 21:
        fillNoise(ctx, '#7c7c7c', ['#707070', '#878787'], 21);
        ctx.fillStyle = '#4d4d4d';
        ctx.fillRect(0, 7, 16, 1); ctx.fillRect(0, 15, 16, 1);
        ctx.fillRect(7, 0, 1, 8); ctx.fillRect(15, 8, 1, 8);
        break;
      case 22:
        ctx.fillStyle = '#c4c0b8'; ctx.fillRect(0, 0, 16, 16);
        ctx.fillStyle = '#9e4736';
        for (let row = 0; row < 4; row++) {
          const off = (row % 2) * 4;
          for (let col = -1; col < 3; col++) {
            ctx.fillRect(col * 8 + off + 1, row * 4 + 1, 7, 3);
          }
        }
        break;
      case 23:
        fillNoise(ctx, '#dfd199', ['#d4c485', '#ebe0b0'], 23);
        ctx.fillStyle = '#baa96c'; ctx.fillRect(0, 3, 16, 1); ctx.fillRect(0, 12, 16, 1);
        break;
      case 24:
        ctx.fillStyle = 'rgba(185, 232, 248, 0.22)'; ctx.fillRect(0, 0, 16, 16);
        ctx.strokeStyle = '#bce6f2'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, 15, 15);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(3, 3, 3, 1); ctx.fillRect(3, 4, 1, 2);
        ctx.fillRect(11, 11, 2, 1);
        break;
      case 25: fillNoise(ctx, '#1b1129', ['#110a1a', '#2b1b42', '#3d245c'], 25); break;
      case 26: fillNoise(ctx, '#9aa2ad', ['#8d95a1', '#a8b0bc'], 26); break;
      case 27: fillNoise(ctx, '#f2f7fa', ['#e4eef5', '#ffffff'], 27); break;
      case 28:
        fillNoise(ctx, 'rgba(130, 198, 250, 0.78)', ['rgba(165, 218, 255, 0.78)', 'rgba(105, 178, 240, 0.78)'], 28);
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(2, 3, 5, 1); ctx.fillRect(9, 10, 4, 1);
        break;
      case 29:
        fillNoise(ctx, '#286e2a', ['#1f5921', '#348236'], 29);
        ctx.fillStyle = '#153d17';
        for (let y = 2; y < 15; y += 4) { ctx.fillRect(2, y, 1, 1); ctx.fillRect(13, y + 1, 1, 1); }
        break;
      case 30:
        fillNoise(ctx, '#d9761a', ['#c46410', '#e88827'], 30);
        ctx.fillStyle = '#9e4c09';
        for (let x = 3; x < 16; x += 4) ctx.fillRect(x, 0, 1, 16);
        if (face === 'top') { ctx.fillStyle = '#4c6e24'; ctx.fillRect(6, 6, 4, 4); }
        break;
      case 31:
        if (face === 'top' || face === 'bottom') {
          drawPlanksTile(ctx, '#b58952', '#a37843', '#7a572c', 31);
        } else {
          drawPlanksTile(ctx, '#b58952', '#a37843', '#7a572c', 31);
          ctx.fillStyle = '#2e2217'; ctx.fillRect(0, 3, 16, 5); ctx.fillRect(0, 10, 16, 4);
          const cols = ['#c43131', '#2f65c4', '#389c42', '#d4b32f', '#8c3ab5'];
          for (let x = 1; x < 15; x += 2) {
            ctx.fillStyle = cols[(x * 3) % cols.length]; ctx.fillRect(x, 4, 2, 4);
            ctx.fillStyle = cols[(x * 5 + 2) % cols.length]; ctx.fillRect(x, 10, 2, 4);
          }
        }
        break;
      case 32: // Crafting Table
        drawPlanksTile(ctx, '#a87643', '#966535', '#6b4520', 32);
        if (face === 'top') {
          ctx.fillStyle = '#5c3a18';
          ctx.fillRect(5, 1, 1, 14); ctx.fillRect(10, 1, 1, 14);
          ctx.fillRect(1, 5, 14, 1); ctx.fillRect(1, 10, 14, 1);
        } else {
          ctx.fillStyle = '#4f3216'; ctx.fillRect(0, 0, 16, 2);
          ctx.fillStyle = '#c4c4c4'; ctx.fillRect(3, 5, 3, 6);
          ctx.fillStyle = '#5c3a18'; ctx.fillRect(10, 5, 2, 7);
        }
        break;
      case 33: // Furnace
        fillNoise(ctx, '#737373', ['#616161', '#858585'], 33);
        if (face === 'side') {
          ctx.fillStyle = '#242424'; ctx.fillRect(3, 4, 10, 4); ctx.fillRect(4, 10, 8, 5);
          ctx.fillStyle = '#f28c28'; ctx.fillRect(6, 12, 4, 2);
        }
        break;
      case 34: // Chest
        fillNoise(ctx, '#a66d2e', ['#915d23', '#ba7e3c'], 34);
        ctx.fillStyle = '#382511'; ctx.fillRect(0, 0, 16, 2); ctx.fillRect(0, 14, 16, 2);
        ctx.fillRect(0, 0, 2, 16); ctx.fillRect(14, 0, 2, 16);
        if (face === 'side') {
          ctx.fillRect(0, 5, 16, 1);
          ctx.fillStyle = '#e0d3a8'; ctx.fillRect(7, 4, 2, 4);
        }
        break;
      case 35: // Torch
        ctx.fillStyle = '#7a5228'; ctx.fillRect(7, 6, 2, 10);
        ctx.fillStyle = '#ff9d00'; ctx.fillRect(6, 3, 4, 4);
        ctx.fillStyle = '#fff066'; ctx.fillRect(7, 4, 2, 2);
        break;
      case 36: fillNoise(ctx, '#f2c957', ['#d99f2b', '#fff099', '#b87c1a'], 36); break;
      case 37: // TNT
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#b82820', ['#991e17', '#cc352d'], 37);
          ctx.fillStyle = '#222'; ctx.fillRect(6, 6, 4, 4);
        } else {
          ctx.fillStyle = '#c92e26'; ctx.fillRect(0, 0, 16, 16);
          ctx.fillStyle = '#e8e8e8'; ctx.fillRect(0, 5, 16, 6);
          ctx.fillStyle = '#1f1f1f';
          ctx.fillRect(2, 6, 3, 1); ctx.fillRect(3, 7, 1, 3);
          ctx.fillRect(6, 6, 1, 4); ctx.fillRect(7, 7, 1, 1); ctx.fillRect(8, 6, 1, 4);
          ctx.fillRect(11, 6, 3, 1); ctx.fillRect(12, 7, 1, 3);
        }
        break;
      case 38: // Water
        fillNoise(ctx, 'rgba(38, 128, 224, 0.74)', ['rgba(52, 146, 240, 0.74)', 'rgba(28, 108, 200, 0.74)'], 38);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(2, 4, 6, 1); ctx.fillRect(8, 11, 5, 1);
        break;
      case 39: // Lava
        fillNoise(ctx, '#e8530e', ['#ff8811', '#ffba26', '#c22b06'], 39);
        break;
      case 40: fillNoise(ctx, '#e8e8e8', ['#dcdcdc', '#f5f5f5'], 40); break;
      case 41: fillNoise(ctx, '#c72c2c', ['#b02121', '#db3b3b'], 41); break;
      case 42: fillNoise(ctx, '#2c58c7', ['#2147ab', '#3c6be0'], 42); break;
      case 43:
        fillNoise(ctx, '#f5cc3b', ['#e0b024', '#ffe169'], 43);
        ctx.strokeStyle = '#c49212'; ctx.strokeRect(0.5, 0.5, 15, 15);
        break;
      case 44:
        fillNoise(ctx, '#4be6e0', ['#34cfc9', '#7ef5f0'], 44);
        ctx.strokeStyle = '#1fa8a3'; ctx.strokeRect(0.5, 0.5, 15, 15);
        break;
      case 45: drawPlanksTile(ctx, '#b58952', '#a37843', '#7a572c', 9); break;
      case 46: drawPlanksTile(ctx, '#d9c896', '#cbb884', '#a89564', 12); break;
      case 47:
        fillNoise(ctx, '#8a8a8a', ['#7b7b7b', '#999999', '#6e6e6e'], 47);
        ctx.strokeStyle = '#5c5c5c'; ctx.strokeRect(0.5, 0.5, 15, 15);
        break;
      case 48:
        fillNoise(ctx, '#7a7a7a', ['#636363', '#8f8f8f', '#525252'], 4);
        ctx.fillStyle = '#474747';
        ctx.fillRect(0, 5, 16, 1); ctx.fillRect(0, 11, 16, 1);
        ctx.fillRect(5, 0, 1, 6); ctx.fillRect(11, 5, 1, 6); ctx.fillRect(3, 11, 1, 5);
        break;
      case 49:
        fillNoise(ctx, '#7d7d7d', ['#6e6e6e', '#8c8c8c'], 21);
        ctx.fillStyle = '#545454';
        ctx.fillRect(0, 7, 16, 1); ctx.fillRect(0, 15, 16, 1);
        ctx.fillRect(7, 0, 1, 8); ctx.fillRect(15, 8, 1, 8);
        break;
      case 50:
        fillNoise(ctx, '#9c483b', ['#873b2f', '#ad5547'], 22);
        ctx.fillStyle = '#c7c2b8';
        for (let row = 0; row < 4; row++) {
          const y = row * 4;
          ctx.fillRect(0, y, 16, 1);
          const off = (row % 2) * 4;
          ctx.fillRect(off, y, 1, 4); ctx.fillRect(off + 8, y, 1, 4);
        }
        break;
      case 51:
        fillNoise(ctx, '#dfd39a', ['#d4c687', '#ebe0ab'], 23);
        ctx.fillStyle = '#bfb073';
        ctx.fillRect(0, 4, 16, 1); ctx.fillRect(0, 12, 16, 1);
        break;
      case 52: // Stone Pillar
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#858585', ['#757575', '#969696'], 52);
          ctx.strokeStyle = '#595959'; ctx.lineWidth = 1.5; ctx.strokeRect(2, 2, 12, 12);
          ctx.strokeStyle = '#a3a3a3'; ctx.lineWidth = 1; ctx.strokeRect(5, 5, 6, 6);
        } else {
          fillNoise(ctx, '#828282', ['#737373', '#919191'], 52);
          for (let x = 0; x < 16; x += 4) {
            ctx.fillStyle = '#5e5e5e'; ctx.fillRect(x, 0, 1, 16);
            ctx.fillStyle = '#9e9e9e'; ctx.fillRect(x + 1, 0, 1, 16);
          }
          ctx.fillStyle = '#595959'; ctx.fillRect(0, 0, 16, 2); ctx.fillRect(0, 14, 16, 2);
        }
        break;
      case 53: // Marble Pillar
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#f0eee9', ['#e3e0d8', '#ffffff'], 53);
          ctx.strokeStyle = '#c4bfb3'; ctx.lineWidth = 1.5; ctx.strokeRect(2, 2, 12, 12);
          ctx.strokeStyle = '#d6d2c7'; ctx.lineWidth = 1; ctx.strokeRect(5, 5, 6, 6);
        } else {
          fillNoise(ctx, '#edeae4', ['#e0ddd5', '#f7f5f0'], 53);
          for (let x = 0; x < 16; x += 4) {
            ctx.fillStyle = '#c7c2b6'; ctx.fillRect(x, 0, 1, 16);
            ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 1, 0, 1, 16);
          }
          ctx.fillStyle = '#bdb8ab'; ctx.fillRect(0, 0, 16, 2); ctx.fillRect(0, 14, 16, 2);
        }
        break;
      case 54: // Sandstone Pillar
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#dfd39a', ['#d4c687', '#ebe0ab'], 54);
          ctx.strokeStyle = '#b5a567'; ctx.lineWidth = 1.5; ctx.strokeRect(2, 2, 12, 12);
          ctx.strokeStyle = '#f2e8b8'; ctx.lineWidth = 1; ctx.strokeRect(5, 5, 6, 6);
        } else {
          fillNoise(ctx, '#dfd39a', ['#d4c687', '#ebe0ab'], 54);
          for (let x = 0; x < 16; x += 4) {
            ctx.fillStyle = '#b8a86a'; ctx.fillRect(x, 0, 1, 16);
            ctx.fillStyle = '#f2e8b8'; ctx.fillRect(x + 1, 0, 1, 16);
          }
          ctx.fillStyle = '#b09f60'; ctx.fillRect(0, 0, 16, 2); ctx.fillRect(0, 14, 16, 2);
        }
        break;
      case 55: // Oak Round Pillar
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#b8945f', ['#a37f4b', '#c9a670'], 55);
          ctx.strokeStyle = '#634625'; ctx.lineWidth = 1.5; ctx.strokeRect(2, 2, 12, 12);
          ctx.strokeStyle = '#8c693a'; ctx.lineWidth = 1; ctx.strokeRect(5, 5, 6, 6);
        } else {
          fillNoise(ctx, '#9c7341', ['#8a6334', '#ad814c'], 55);
          for (let x = 0; x < 16; x += 4) {
            ctx.fillStyle = '#6e4e26'; ctx.fillRect(x, 0, 1, 16);
            ctx.fillStyle = '#ba8e56'; ctx.fillRect(x + 1, 0, 1, 16);
          }
          ctx.fillStyle = '#5c3f1d'; ctx.fillRect(0, 0, 16, 2); ctx.fillRect(0, 14, 16, 2);
        }
        break;
      case 56: // Birch Round Pillar
        if (face === 'top' || face === 'bottom') {
          fillNoise(ctx, '#d9c896', ['#cbb884', '#e6d7ab'], 56);
          ctx.strokeStyle = '#9e8d5e'; ctx.lineWidth = 1.5; ctx.strokeRect(2, 2, 12, 12);
        } else {
          fillNoise(ctx, '#e6e3da', ['#d9d5ca', '#f2f0e8'], 56);
          for (let x = 0; x < 16; x += 4) {
            ctx.fillStyle = '#bab5a8'; ctx.fillRect(x, 0, 1, 16);
            ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 1, 0, 1, 16);
          }
          ctx.fillStyle = '#4a4842';
          ctx.fillRect(3, 4, 4, 1); ctx.fillRect(10, 9, 5, 1); ctx.fillRect(5, 12, 3, 1);
        }
        break;
    }
  }

  function buildAtlas() {
    let slot = 0;
    const alloc = (id, face) => {
      const idx = slot++;
      const tx = (idx % ATLAS_TILES) * TILE_PX;
      const ty = Math.floor(idx / ATLAS_TILES) * TILE_PX;
      drawTileToCanvas(atlasCtx, tx, ty, ctx => drawBlockFace(ctx, id, face));
      return idx;
    };

    const multiFace = new Set([1, 8, 11, 30, 31, 32, 33, 34, 37, 52, 53, 54, 55, 56]);
    const iconCanvas = document.createElement('canvas');
    iconCanvas.width = 16; iconCanvas.height = 16;
    const iconCtx = iconCanvas.getContext('2d');

    for (const b of PLACEABLE_BLOCKS) {
      if (multiFace.has(b.id)) {
        const side = alloc(b.id, 'side');
        const top = alloc(b.id, 'top');
        const bottom = (b.id === 1) ? alloc(b.id, 'bottom') : top;
        blockFaces[b.id] = { top, side, bottom };
      } else {
        const s = alloc(b.id, 'side');
        blockFaces[b.id] = { top: s, side: s, bottom: s };
      }
      // Generate crisp 16x16 UI icon (custom silhouette for Slabs & Round Pillars!)
      drawTileToCanvas(iconCtx, 0, 0, ctx => {
        drawBlockFace(ctx, b.id, 'side');
        if (b.shape === 'slab') {
          ctx.clearRect(0, 0, 16, 7);
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.fillRect(0, 7, 16, 1);
          ctx.strokeStyle = 'rgba(0,0,0,0.45)';
          ctx.strokeRect(0.5, 7.5, 15, 8);
        } else if (b.shape === 'pillar') {
          ctx.clearRect(0, 0, 2, 16);
          ctx.clearRect(14, 0, 2, 16);
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.fillRect(2, 0, 2, 16);
          ctx.fillRect(12, 0, 2, 16);
          ctx.fillStyle = 'rgba(255,255,255,0.25)';
          ctx.fillRect(5, 0, 2, 16);
        }
      });
      iconUrls[b.id] = iconCanvas.toDataURL();
    }
  }
  buildAtlas();

  /* -------------------- 2. STORAGE (IndexedDB + localStorage fallback) -------------------- */
  const Storage = (() => {
    const DB_NAME = 'BlockCraft3D_DB';
    const STORE = 'worlds';
    const LS_KEY = 'blockcraft_3d_saves_v1';
    let db = null;

    function openDB() {
      return new Promise(resolve => {
        if (db) return resolve(db);
        if (!window.indexedDB) return resolve(null);
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = e => {
          const d = e.target.result;
          if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE, { keyPath: 'id' });
        };
        req.onsuccess = e => { db = e.target.result; resolve(db); };
        req.onerror = () => resolve(null);
      });
    }

    async function saveWorld(record) {
      const d = await openDB();
      if (d) {
        return new Promise((resolve, reject) => {
          const tx = d.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(record);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => reject(tx.error);
        });
      }
      const all = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      all[record.id] = record;
      localStorage.setItem(LS_KEY, JSON.stringify(all));
      return true;
    }

    async function listWorlds() {
      const d = await openDB();
      if (d) {
        return new Promise(resolve => {
          const tx = d.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).getAll();
          req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.updatedAt - a.updatedAt));
          req.onerror = () => resolve([]);
        });
      }
      const all = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      return Object.values(all).sort((a, b) => b.updatedAt - a.updatedAt);
    }

    async function deleteWorld(id) {
      const d = await openDB();
      if (d) {
        return new Promise(resolve => {
          const tx = d.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).delete(id);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        });
      }
      const all = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      delete all[id];
      localStorage.setItem(LS_KEY, JSON.stringify(all));
      return true;
    }

    return { saveWorld, listWorlds, deleteWorld };
  })();

  /* -------------------- 3. LIVE BANGLADESH WEATHER + OFFLINE FALLBACK -------------------- */
  class WeatherSystem {
    constructor() {
      this.state = 'clear';
      this.source = 'offline';
      this.tempC = null;
      this.timer = 110;
      this.drops = [];
      this.lightningAlpha = 0;
      for (let i = 0; i < 95; i++) {
        this.drops.push({
          x: Math.random(),
          y: Math.random(),
          len: 10 + Math.random() * 14,
          spd: 0.9 + Math.random() * 0.7
        });
      }
    }

    async initForNewSession() {
      if (!navigator.onLine) {
        this.source = 'offline';
        this.state = ['clear', 'clear', 'cloudy', 'rain'][Math.floor(Math.random() * 4)];
        return;
      }
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 4500);
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,weather_code&timezone=Asia%2FDhaka',
          { signal: ctrl.signal }
        );
        clearTimeout(tid);
        if (!res.ok) throw new Error('net');
        const data = await res.json();
        if (data && data.current) {
          this.source = 'live-bd';
          this.tempC = Math.round(data.current.temperature_2m);
          const c = data.current.weather_code;
          if (c === 0 || c === 1) this.state = 'clear';
          else if (c <= 48) this.state = 'cloudy';
          else if (c >= 95) this.state = 'storm';
          else this.state = 'rain';
          this.timer = 160;
          return;
        }
      } catch (_) {}
      this.source = 'offline';
      this.state = 'clear';
    }

    setState(s) {
      this.state = s;
      this.timer = 140;
    }

    update(dt) {
      this.timer -= dt;
      if (this.timer <= 0) {
        const r = Math.random();
        if (this.state === 'clear') this.state = r < 0.65 ? 'cloudy' : 'clear';
        else if (this.state === 'cloudy') this.state = r < 0.45 ? 'rain' : (r < 0.8 ? 'clear' : 'storm');
        else if (this.state === 'rain') this.state = r < 0.5 ? 'cloudy' : (r < 0.75 ? 'storm' : 'clear');
        else this.state = r < 0.65 ? 'rain' : 'cloudy';
        this.timer = 95 + Math.random() * 110;
      }

      if (this.state === 'rain' || this.state === 'storm') {
        const mult = this.state === 'storm' ? 1.55 : 1.0;
        for (const d of this.drops) {
          d.y += d.spd * mult * dt * 1.4;
          d.x -= dt * 0.14 * mult;
          if (d.y > 1) { d.y = -0.05; d.x = Math.random(); }
          if (d.x < 0) d.x += 1;
        }
      }

      if (this.state === 'storm' && Math.random() < dt * 0.12) {
        this.lightningAlpha = 0.72;
      }
      if (this.lightningAlpha > 0) this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 2.4);
    }

    getLabel() {
      const m = { clear: '☀️ Clear', cloudy: '☁️ Cloudy', rain: '🌧️ Rain', storm: '⛈️ Storm' };
      const tag = this.source === 'live-bd'
        ? (this.tempC !== null ? ` • BD ${this.tempC}°C` : ' • BD Live')
        : ' • Offline';
      return (m[this.state] || '☀️ Clear') + tag;
    }
  }

  /* -------------------- 4. 3D VOXEL WORLD (64 x 48 x 64) -------------------- */
  const WX = 64, WY = 48, WZ = 64;
  const CHUNK_SZ = 16;
  const CX_COUNT = WX / CHUNK_SZ; // 4
  const CZ_COUNT = WZ / CHUNK_SZ; // 4
  const SEA_LEVEL = 17;

  class World3D {
    constructor(seed) {
      this.seed = seed || Math.floor(Math.random() * 999999);
      this.blocks = new Uint8Array(WX * WY * WZ);
      this.dirtyChunks = new Set();
    }

    idx(x, y, z) {
      return (y * WZ + z) * WX + x;
    }

    inBounds(x, y, z) {
      return x >= 0 && x < WX && y >= 0 && y < WY && z >= 0 && z < WZ;
    }

    get(x, y, z) {
      if (!this.inBounds(x, y, z)) return 0;
      return this.blocks[this.idx(x, y, z)];
    }

    set(x, y, z, id, markDirty = true) {
      if (!this.inBounds(x, y, z)) return;
      this.blocks[this.idx(x, y, z)] = id;
      if (markDirty) this.markAround(x, z);
    }

    markAround(x, z) {
      const cx = Math.floor(x / CHUNK_SZ);
      const cz = Math.floor(z / CHUNK_SZ);
      this.dirtyChunks.add(`${cx},${cz}`);
      if (x % CHUNK_SZ === 0 && cx > 0) this.dirtyChunks.add(`${cx - 1},${cz}`);
      if (x % CHUNK_SZ === CHUNK_SZ - 1 && cx < CX_COUNT - 1) this.dirtyChunks.add(`${cx + 1},${cz}`);
      if (z % CHUNK_SZ === 0 && cz > 0) this.dirtyChunks.add(`${cx},${cz - 1}`);
      if (z % CHUNK_SZ === CHUNK_SZ - 1 && cz < CZ_COUNT - 1) this.dirtyChunks.add(`${cx},${cz + 1}`);
    }

    markAllDirty() {
      for (let cx = 0; cx < CX_COUNT; cx++) {
        for (let cz = 0; cz < CZ_COUNT; cz++) this.dirtyChunks.add(`${cx},${cz}`);
      }
    }

    noise2D(x, z, scale, off) {
      const nx = x / scale, nz = z / scale;
      const x0 = Math.floor(nx), z0 = Math.floor(nz);
      const fx = nx - x0, fz = nz - z0;
      const ux = fx * fx * (3 - 2 * fx);
      const uz = fz * fz * (3 - 2 * fz);
      const a = hash2(x0, z0, this.seed + off);
      const b = hash2(x0 + 1, z0, this.seed + off);
      const c = hash2(x0, z0 + 1, this.seed + off);
      const d = hash2(x0 + 1, z0 + 1, this.seed + off);
      return (a * (1 - ux) + b * ux) * (1 - uz) + (c * (1 - ux) + d * ux) * uz;
    }

    generate() {
      this.blocks.fill(0);
      const heights = new Int32Array(WX * WZ);
      const biomes = new Uint8Array(WX * WZ); // 0=plains, 1=desert, 2=snow

      for (let z = 0; z < WZ; z++) {
        for (let x = 0; x < WX; x++) {
          const bVal = this.noise2D(x, z, 28, 700);
          const biome = bVal < 0.30 ? 1 : (bVal > 0.72 ? 2 : 0);
          biomes[z * WX + x] = biome;

          const h1 = this.noise2D(x, z, 22, 10) * 10;
          const h2 = this.noise2D(x, z, 9, 20) * 4;
          const h = Math.max(12, Math.min(34, Math.floor(14 + h1 + h2)));
          heights[z * WX + x] = h;

          for (let y = 0; y < WY; y++) {
            let id = 0;
            if (y === 0) {
              id = 5; // Bedrock
            } else if (y < h - 3) {
              // Stone + Ores + Caves
              const cave = this.noise2D(x + y * 0.7, z - y * 0.7, 7, 500);
              if (y > 2 && y < h - 4 && cave > 0.77) {
                id = y <= 3 ? 39 : 0; // Deep lava or air cave
              } else {
                const r = hash2(x * 31 + y, z * 17 + y, this.seed + 99);
                if (y <= 8 && r < 0.012) id = 17; // Diamond
                else if (y <= 10 && r < 0.018) id = 18; // Emerald
                else if (y <= 13 && r < 0.032) id = 16; // Gold
                else if (y <= 12 && r < 0.05) id = 19; // Redstone
                else if (y <= 15 && r < 0.065) id = 20; // Lapis
                else if (y <= 22 && r < 0.095) id = 15; // Iron
                else if (r < 0.13) id = 14; // Coal
                else id = 3; // Stone
              }
            } else if (y < h) {
              id = biome === 1 ? 23 : 2; // Sandstone or Dirt
            } else if (y === h) {
              if (h <= SEA_LEVEL) id = 6; // Sand shore/lakebed
              else if (biome === 1) id = 6; // Desert sand
              else if (biome === 2) id = 27; // Snow block
              else id = 1; // Grass
            } else if (y <= SEA_LEVEL) {
              id = (biome === 2 && y === SEA_LEVEL) ? 28 : 38; // Ice or Water
            }
            this.blocks[this.idx(x, y, z)] = id;
          }
        }
      }

      // Trees, Cacti, Pumpkins
      for (let z = 3; z < WZ - 3; z += 2) {
        for (let x = 3; x < WX - 3; x += 2) {
          const h = heights[z * WX + x];
          const biome = biomes[z * WX + x];
          if (h <= SEA_LEVEL + 1 || h > 34) continue;
          const r = hash2(x, z, this.seed + 333);

          if (biome === 1 && r < 0.06) {
            const ch = 2 + Math.floor(r * 40) % 2;
            for (let i = 1; i <= ch; i++) this.set(x, h + i, z, 29, false);
          } else if (biome === 0 && r < 0.085) {
            const birch = hash2(x, z, this.seed + 444) > 0.65;
            const logId = birch ? 11 : 8;
            const leafId = birch ? 13 : 10;
            const th = 4 + Math.floor(hash2(x, z, this.seed + 555) * 2);
            for (let i = 1; i <= th; i++) this.set(x, h + i, z, logId, false);
            for (let dy = th - 1; dy <= th + 1; dy++) {
              const rad = dy === th + 1 ? 1 : 2;
              for (let dz = -rad; dz <= rad; dz++) {
                for (let dx = -rad; dx <= rad; dx++) {
                  if (Math.abs(dx) === rad && Math.abs(dz) === rad && dy === th + 1) continue;
                  if (this.get(x + dx, h + dy, z + dz) === 0) {
                    this.set(x + dx, h + dy, z + dz, leafId, false);
                  }
                }
              }
            }
          } else if (biome === 0 && r > 0.985) {
            this.set(x, h + 1, z, 30, false); // Pumpkin
          }
        }
      }

      this.markAllDirty();
    }

    findSpawn() {
      let bestX = Math.floor(WX / 2), bestZ = Math.floor(WZ / 2);
      for (let rad = 0; rad < 20; rad++) {
        for (let dz = -rad; dz <= rad; dz++) {
          for (let dx = -rad; dx <= rad; dx++) {
            const x = Math.floor(WX / 2) + dx;
            const z = Math.floor(WZ / 2) + dz;
            if (x < 4 || x >= WX - 4 || z < 4 || z >= WZ - 4) continue;
            for (let y = WY - 4; y >= SEA_LEVEL + 1; y--) {
              const b = this.get(x, y, z);
              if (b === 1 || b === 6 || b === 27) {
                if (this.get(x, y + 1, z) === 0 && this.get(x, y + 2, z) === 0) {
                  return { x: x + 0.5, y: y + 1.02, z: z + 0.5 };
                }
                break;
              }
            }
          }
        }
      }
      return { x: bestX + 0.5, y: 30, z: bestZ + 0.5 };
    }

    // Compact RLE compression for fast IndexedDB saves
    serialize() {
      const out = [];
      let prev = this.blocks[0], count = 1;
      for (let i = 1; i < this.blocks.length; i++) {
        const cur = this.blocks[i];
        if (cur === prev && count < 65535) {
          count++;
        } else {
          out.push(prev, count);
          prev = cur;
          count = 1;
        }
      }
      out.push(prev, count);
      return { seed: this.seed, rle: out };
    }

    deserialize(data) {
      this.seed = data.seed || 12345;
      const rle = data.rle || [];
      let pos = 0;
      for (let i = 0; i < rle.length; i += 2) {
        const val = rle[i], cnt = rle[i + 1];
        for (let k = 0; k < cnt && pos < this.blocks.length; k++) {
          this.blocks[pos++] = val;
        }
      }
      this.markAllDirty();
    }
  }

  /* -------------------- 5. PURE WEBGL 3D VOXEL RENDERER -------------------- */
  class Mat4 {
    static create() { return new Float32Array(16); }
    static perspective(out, fovy, aspect, near, far) {
      const f = 1.0 / Math.tan(fovy / 2);
      const nf = 1 / (near - far);
      out.fill(0);
      out[0] = f / aspect;
      out[5] = f;
      out[10] = (far + near) * nf;
      out[11] = -1;
      out[14] = (2 * far * near) * nf;
      return out;
    }
    static viewFPS(out, px, py, pz, yaw, pitch) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      // Forward = (sy * cp, sp, -cy * cp)
      const rx = cy, ry = 0, rz = sy;
      const ux = -sy * sp, uy = cp, uz = cy * sp;
      const fx = -sy * cp, fy = -sp, fz = cy * cp; // -forward (Z axis)

      out[0] = rx; out[4] = ry; out[8]  = rz; out[12] = -(rx * px + ry * py + rz * pz);
      out[1] = ux; out[5] = uy; out[9]  = uz; out[13] = -(ux * px + uy * py + uz * pz);
      out[2] = fx; out[6] = fy; out[10] = fz; out[14] = -(fx * px + fy * py + fz * pz);
      out[3] = 0;  out[7] = 0;  out[11] = 0;  out[15] = 1;
      return out;
    }
    static multiply(out, a, b) {
      for (let i = 0; i < 4; i++) {
        const b0 = b[i * 4], b1 = b[i * 4 + 1], b2 = b[i * 4 + 2], b3 = b[i * 4 + 3];
        out[i * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
        out[i * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
        out[i * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
        out[i * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
      }
      return out;
    }
  }

  class VoxelRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
      if (!gl) throw new Error('WebGL not supported on this browser.');
      this.gl = gl;
      this.chunks = new Map();
      this.proj = Mat4.create();
      this.view = Mat4.create();
      this.mvp = Mat4.create();

      this.initShaders();
      this.initAtlasTexture();
      this.initWireframe();
    }

    compile(type, src) {
      const gl = this.gl;
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s));
      }
      return s;
    }

    initShaders() {
      const gl = this.gl;
      const vs = `
        attribute vec3 a_pos;
        attribute vec2 a_uv;
        attribute float a_shade;
        attribute float a_emissive;
        uniform mat4 u_mvp;
        uniform vec3 u_camPos;
        varying vec2 v_uv;
        varying float v_shade;
        varying float v_emissive;
        varying float v_dist;
        void main() {
          gl_Position = u_mvp * vec4(a_pos, 1.0);
          v_uv = a_uv;
          v_shade = a_shade;
          v_emissive = a_emissive;
          v_dist = length(a_pos - u_camPos);
        }
      `;
      const fs = `
        precision mediump float;
        uniform sampler2D u_tex;
        uniform float u_daylight;
        uniform vec3 u_fogColor;
        varying vec2 v_uv;
        varying float v_shade;
        varying float v_emissive;
        varying float v_dist;
        void main() {
          vec4 c = texture2D(u_tex, v_uv);
          if (c.a < 0.08) discard;
          float light = max(v_shade * u_daylight, v_emissive);
          vec3 col = c.rgb * light;
          float fogFactor = clamp((v_dist - 28.0) / 34.0, 0.0, 1.0);
          col = mix(col, u_fogColor, fogFactor);
          gl_FragColor = vec4(col, c.a);
        }
      `;
      const p = gl.createProgram();
      gl.attachShader(p, this.compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, this.compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      this.prog = p;
      this.loc = {
        pos: gl.getAttribLocation(p, 'a_pos'),
        uv: gl.getAttribLocation(p, 'a_uv'),
        shade: gl.getAttribLocation(p, 'a_shade'),
        emissive: gl.getAttribLocation(p, 'a_emissive'),
        mvp: gl.getUniformLocation(p, 'u_mvp'),
        camPos: gl.getUniformLocation(p, 'u_camPos'),
        tex: gl.getUniformLocation(p, 'u_tex'),
        daylight: gl.getUniformLocation(p, 'u_daylight'),
        fogColor: gl.getUniformLocation(p, 'u_fogColor')
      };

      // Wireframe selection shader
      const wvs = `
        attribute vec3 a_pos;
        uniform mat4 u_mvp;
        uniform vec3 u_offset;
        uniform float u_scaleY;
        void main() {
          vec3 p = vec3(a_pos.x, a_pos.y * u_scaleY, a_pos.z);
          gl_Position = u_mvp * vec4(p + u_offset, 1.0);
        }
      `;
      const wfs = `
        precision mediump float;
        uniform vec4 u_color;
        void main() { gl_FragColor = u_color; }
      `;
      const wp = gl.createProgram();
      gl.attachShader(wp, this.compile(gl.VERTEX_SHADER, wvs));
      gl.attachShader(wp, this.compile(gl.FRAGMENT_SHADER, wfs));
      gl.linkProgram(wp);
      this.wireProg = wp;
      this.wireLoc = {
        pos: gl.getAttribLocation(wp, 'a_pos'),
        mvp: gl.getUniformLocation(wp, 'u_mvp'),
        offset: gl.getUniformLocation(wp, 'u_offset'),
        scaleY: gl.getUniformLocation(wp, 'u_scaleY'),
        color: gl.getUniformLocation(wp, 'u_color')
      };
    }

    initAtlasTexture() {
      const gl = this.gl;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.atlasTex = tex;
    }

    initWireframe() {
      const gl = this.gl;
      const e = 0.004, a = -e, b = 1 + e;
      const lines = new Float32Array([
        a,a,a, b,a,a,  b,a,a, b,a,b,  b,a,b, a,a,b,  a,a,b, a,a,a,
        a,b,a, b,b,a,  b,b,a, b,b,b,  b,b,b, a,b,b,  a,b,b, a,b,a,
        a,a,a, a,b,a,  b,a,a, b,b,a,  b,a,b, b,b,b,  a,a,b, a,b,b
      ]);
      this.wireBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.wireBuf);
      gl.bufferData(gl.ARRAY_BUFFER, lines, gl.STATIC_DRAW);
    }

    rebuildChunk(world, cx, cz) {
      const gl = this.gl;
      const key = `${cx},${cz}`;
      const opaque = [];
      const trans = [];

      const x0 = cx * CHUNK_SZ, x1 = x0 + CHUNK_SZ;
      const z0 = cz * CHUNK_SZ, z1 = z0 + CHUNK_SZ;
      const tileStep = 1 / ATLAS_TILES;
      const eps = 0.0006;

      const pushQuad = (arr, p0, p1, p2, p3, tileIdx, shade, emissive) => {
        const tx = (tileIdx % ATLAS_TILES) * tileStep;
        const ty = Math.floor(tileIdx / ATLAS_TILES) * tileStep;
        const u0 = tx + eps, u1 = tx + tileStep - eps;
        const v0 = ty + eps, v1 = ty + tileStep - eps;
        // Two triangles: 0-1-2, 0-2-3
        arr.push(
          p0[0], p0[1], p0[2], u0, v1, shade, emissive,
          p1[0], p1[1], p1[2], u1, v1, shade, emissive,
          p2[0], p2[1], p2[2], u1, v0, shade, emissive,
          p0[0], p0[1], p0[2], u0, v1, shade, emissive,
          p2[0], p2[1], p2[2], u1, v0, shade, emissive,
          p3[0], p3[1], p3[2], u0, v0, shade, emissive
        );
      };

      for (let y = 0; y < WY; y++) {
        for (let z = z0; z < z1; z++) {
          for (let x = x0; x < x1; x++) {
            const id = world.get(x, y, z);
            if (id === 0) continue;
            const b = BLOCK_MAP.get(id);
            const f = blockFaces[id];
            const em = b.light ? b.light : 0.0;
            const target = (b.transparent || b.liquid) ? trans : opaque;

            // Special crossed-quad geometry for Torch
            if (id === 35) {
              const t = f.side;
              pushQuad(trans, [x+0.2,y,z+0.2], [x+0.8,y,z+0.8], [x+0.8,y+0.85,z+0.8], [x+0.2,y+0.85,z+0.2], t, 1.0, 1.0);
              pushQuad(trans, [x+0.8,y,z+0.8], [x+0.2,y,z+0.2], [x+0.2,y+0.85,z+0.2], [x+0.8,y+0.85,z+0.8], t, 1.0, 1.0);
              pushQuad(trans, [x+0.2,y,z+0.8], [x+0.8,y,z+0.2], [x+0.8,y+0.85,z+0.2], [x+0.2,y+0.85,z+0.8], t, 1.0, 1.0);
              pushQuad(trans, [x+0.8,y,z+0.2], [x+0.2,y,z+0.8], [x+0.2,y+0.85,z+0.8], [x+0.8,y+0.85,z+0.2], t, 1.0, 1.0);
              continue;
            }

            // Round 16-sided Cylindrical Pillar geometry
            if (b.shape === 'pillar') {
              const segs = 16;
              const rad = 0.44;
              const cx = x + 0.5, cz = z + 0.5;
              const topTile = f.top, sideTile = f.side, botTile = f.bottom;
              const ttx = (topTile % ATLAS_TILES) * tileStep;
              const tty = Math.floor(topTile / ATLAS_TILES) * tileStep;
              const btx = (botTile % ATLAS_TILES) * tileStep;
              const bty = Math.floor(botTile / ATLAS_TILES) * tileStep;
              const stx = (sideTile % ATLAS_TILES) * tileStep;
              const sty = Math.floor(sideTile / ATLAS_TILES) * tileStep;
              const su0 = stx + eps, su1 = stx + tileStep - eps;
              const sv0 = sty + eps, sv1 = sty + tileStep - eps;

              for (let s = 0; s < segs; s++) {
                const a0 = (s / segs) * Math.PI * 2;
                const a1 = ((s + 1) / segs) * Math.PI * 2;
                const c0 = Math.cos(a0), s0 = Math.sin(a0);
                const c1 = Math.cos(a1), s1 = Math.sin(a1);
                const x0p = cx + c0 * rad, z0p = cz + s0 * rad;
                const x1p = cx + c1 * rad, z1p = cz + s1 * rad;

                // Smooth cylindrical directional lighting
                const midA = (a0 + a1) * 0.5;
                const sideShade = 0.68 + 0.28 * (0.5 + 0.5 * Math.cos(midA - 0.8));
                const uA = su0 + (s / segs) * (su1 - su0);
                const uB = su0 + ((s + 1) / segs) * (su1 - su0);

                // Side quad (CCW outward)
                opaque.push(
                  x1p, y,     z1p, uB, sv1, sideShade, em,
                  x0p, y,     z0p, uA, sv1, sideShade, em,
                  x0p, y + 1, z0p, uA, sv0, sideShade, em,
                  x1p, y,     z1p, uB, sv1, sideShade, em,
                  x0p, y + 1, z0p, uA, sv0, sideShade, em,
                  x1p, y + 1, z1p, uB, sv0, sideShade, em
                );

                // Top cap (+Y)
                const tuC = ttx + tileStep * 0.5, tvC = tty + tileStep * 0.5;
                const tu0 = tuC + c0 * (tileStep * 0.46), tv0 = tvC + s0 * (tileStep * 0.46);
                const tu1 = tuC + c1 * (tileStep * 0.46), tv1 = tvC + s1 * (tileStep * 0.46);
                opaque.push(
                  cx,  y + 1, cz,  tuC, tvC, 1.0, em,
                  x1p, y + 1, z1p, tu1, tv1, 1.0, em,
                  x0p, y + 1, z0p, tu0, tv0, 1.0, em
                );

                // Bottom cap (-Y)
                const buC = btx + tileStep * 0.5, bvC = bty + tileStep * 0.5;
                const bu0 = buC + c0 * (tileStep * 0.46), bv0 = bvC + s0 * (tileStep * 0.46);
                const bu1 = buC + c1 * (tileStep * 0.46), bv1 = bvC + s1 * (tileStep * 0.46);
                opaque.push(
                  cx,  y, cz,  buC, bvC, 0.56, em,
                  x0p, y, z0p, bu0, bv0, 0.56, em,
                  x1p, y, z1p, bu1, bv1, 0.56, em
                );
              }
              continue;
            }

            const showFace = (nx, ny, nz) => {
              const nid = world.get(nx, ny, nz);
              if (nid === 0) return true;
              const nb = BLOCK_MAP.get(nid);
              if (b.shape === 'slab') {
                if (ny === y + 1) return true; // Top of slab is at y+0.5 inside cell
                if (nb.shape === 'slab') return false;
              }
              if (b.liquid && nb.liquid) return false;
              if (b.transparent && !b.shape && nid === id) return false;
              return !!(nb.transparent || nb.liquid);
            };

            const topH = b.shape === 'slab' ? 0.5 : (b.liquid && world.get(x, y + 1, z) === 0 ? 0.88 : 1.0);

            // +Y Top
            if (showFace(x, y + 1, z)) {
              pushQuad(target, [x, y + topH, z + 1], [x + 1, y + topH, z + 1], [x + 1, y + topH, z], [x, y + topH, z], f.top, 1.0, em);
            }
            // -Y Bottom
            if (showFace(x, y - 1, z)) {
              pushQuad(target, [x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1], f.bottom, 0.56, em);
            }
            // +Z South
            if (showFace(x, y, z + 1)) {
              pushQuad(target, [x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + topH, z + 1], [x, y + topH, z + 1], f.side, 0.84, em);
            }
            // -Z North
            if (showFace(x, y, z - 1)) {
              pushQuad(target, [x + 1, y, z], [x, y, z], [x, y + topH, z], [x + 1, y + topH, z], f.side, 0.84, em);
            }
            // +X East
            if (showFace(x + 1, y, z)) {
              pushQuad(target, [x + 1, y, z + 1], [x + 1, y, z], [x + 1, y + topH, z], [x + 1, y + topH, z + 1], f.side, 0.72, em);
            }
            // -X West
            if (showFace(x - 1, y, z)) {
              pushQuad(target, [x, y, z], [x, y, z + 1], [x, y + topH, z + 1], [x, y + topH, z], f.side, 0.72, em);
            }
          }
        }
      }

      let mesh = this.chunks.get(key);
      if (!mesh) {
        mesh = { opBuf: gl.createBuffer(), opCount: 0, trBuf: gl.createBuffer(), trCount: 0 };
        this.chunks.set(key, mesh);
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.opBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(opaque), gl.STATIC_DRAW);
      mesh.opCount = opaque.length / 7;

      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.trBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(trans), gl.STATIC_DRAW);
      mesh.trCount = trans.length / 7;
    }

    render(world, cam, sky, hit) {
      const gl = this.gl;
      // Rebuild dirty chunks (up to 4 per frame to stay 60fps)
      if (world.dirtyChunks.size > 0) {
        let built = 0;
        for (const key of Array.from(world.dirtyChunks)) {
          const [cx, cz] = key.split(',').map(Number);
          this.rebuildChunk(world, cx, cz);
          world.dirtyChunks.delete(key);
          if (++built >= 4) break;
        }
      }

      const w = this.canvas.width, h = this.canvas.height;
      gl.viewport(0, 0, w, h);
      gl.clearColor(sky.r, sky.g, sky.b, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);

      Mat4.perspective(this.proj, (72 * Math.PI) / 180, w / Math.max(1, h), 0.1, 110.0);
      Mat4.viewFPS(this.view, cam.x, cam.y, cam.z, cam.yaw, cam.pitch);
      Mat4.multiply(this.mvp, this.proj, this.view);

      gl.useProgram(this.prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
      gl.uniform1i(this.loc.tex, 0);
      gl.uniformMatrix4fv(this.loc.mvp, false, this.mvp);
      gl.uniform3f(this.loc.camPos, cam.x, cam.y, cam.z);
      gl.uniform1f(this.loc.daylight, sky.daylight);
      gl.uniform3f(this.loc.fogColor, sky.r, sky.g, sky.b);

      const stride = 7 * 4;
      const bindPass = (buf, count) => {
        if (count === 0) return;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(this.loc.pos);
        gl.vertexAttribPointer(this.loc.pos, 3, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(this.loc.uv);
        gl.vertexAttribPointer(this.loc.uv, 2, gl.FLOAT, false, stride, 3 * 4);
        gl.enableVertexAttribArray(this.loc.shade);
        gl.vertexAttribPointer(this.loc.shade, 1, gl.FLOAT, false, stride, 5 * 4);
        gl.enableVertexAttribArray(this.loc.emissive);
        gl.vertexAttribPointer(this.loc.emissive, 1, gl.FLOAT, false, stride, 6 * 4);
        gl.drawArrays(gl.TRIANGLES, 0, count);
      };

      // Opaque pass
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      for (const m of this.chunks.values()) bindPass(m.opBuf, m.opCount);

      // Transparent pass (Water, Glass, Leaves, Torch)
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.disable(gl.CULL_FACE);
      for (const m of this.chunks.values()) bindPass(m.trBuf, m.trCount);
      gl.enable(gl.CULL_FACE);

      // Targeted block wireframe
      if (hit) {
        const hb = BLOCK_MAP.get(hit.id);
        const sy = (hb && hb.shape === 'slab') ? 0.5 : 1.0;
        gl.useProgram(this.wireProg);
        gl.uniformMatrix4fv(this.wireLoc.mvp, false, this.mvp);
        gl.uniform3f(this.wireLoc.offset, hit.x, hit.y, hit.z);
        gl.uniform1f(this.wireLoc.scaleY, sy);
        gl.uniform4f(this.wireLoc.color, 0.05, 0.05, 0.05, 0.85);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.wireBuf);
        gl.enableVertexAttribArray(this.wireLoc.pos);
        gl.vertexAttribPointer(this.wireLoc.pos, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.LINES, 0, 24);
      }
    }
  }

  /* -------------------- 6. 3D GAME ENGINE (PHYSICS, RAYCAST, INPUT) -------------------- */
  class Game3D {
    constructor(glCanvas, fxCanvas, callbacks) {
      this.glCanvas = glCanvas;
      this.fxCanvas = fxCanvas;
      this.fx = fxCanvas.getContext('2d');
      this.cb = callbacks;
      this.renderer = new VoxelRenderer(glCanvas);
      this.weather = new WeatherSystem();
      this.world = new World3D();

      this.running = false;
      this.paused = false;
      this.mode = 'survival';
      this.infiniteCheat = false;
      this.worldName = 'My 3D World';
      this.worldId = null;

      this.timeOfDay = 0.30; // ~7:12 AM
      this.dayCount = 1;

      // Player (real Minecraft-like proportions & jump height!)
      this.player = {
        x: 32.5, y: 28, z: 32.5,
        vx: 0, vy: 0, vz: 0,
        yaw: 0, pitch: -0.1,
        halfW: 0.30, height: 1.80, eyeH: 1.62,
        onGround: false, flying: false, inWater: false, headInWater: false,
        health: 20, maxHealth: 20, air: 10,
        fallPeakY: 28, hurtFlash: 0, dmgCd: 0
      };

      // Inventory & Default Mining Mode!
      // selectedSlot === -1 means MINING MODE (default).
      // selectedSlot 0..8 means PLACING MODE with hotbar[selectedSlot]!
      this.inventory = {};
      this.hotbar = [1, 4, 9, 21, 24, 35, 36, 37, 38];
      this.selectedSlot = -1; // DEFAULT = MINING MODE!

      this.keys = {};
      this.touch = { fwd: false, back: false, left: false, right: false, jump: false, down: false };
      this.pointerLocked = false;
      this.mining = { active: false, x: 0, y: 0, z: 0, progress: 0 };
      this.mouseDown = false;
      this.lastSpaceTap = 0;
      this.physicsTick = 0;
      this.lastTs = 0;
      this.rafId = null;

      this.bindInputs();
    }

    initInventory(mode) {
      this.inventory = {};
      PLACEABLE_BLOCKS.forEach(b => { this.inventory[b.id] = 0; });
      if (mode === 'survival') {
        this.inventory[9] = 16;  // Oak Planks
        this.inventory[4] = 16;  // Cobblestone
        this.inventory[35] = 12; // Torches
        this.inventory[32] = 1;  // Crafting Table
      }
      this.selectedSlot = -1; // Always start in Mining Mode
    }

    hasInfinite() {
      return this.mode === 'creative' || this.infiniteCheat;
    }

    isPlacingMode() {
      return this.selectedSlot >= 0 && this.selectedSlot < this.hotbar.length;
    }

    selectMineMode() {
      this.selectedSlot = -1;
      this.mining.progress = 0;
      this.cb.onHudUpdate();
    }

    selectHotbarSlot(index) {
      if (index < 0 || index >= this.hotbar.length) {
        this.selectMineMode();
        return;
      }
      // Tapping the already-selected block slot toggles back to Mining Mode!
      if (this.selectedSlot === index) {
        this.selectMineMode();
      } else {
        this.selectedSlot = index;
        this.mining.active = false;
        this.mining.progress = 0;
        this.cb.onHudUpdate();
      }
    }

    equipBlockFromInventory(blockId) {
      let idx = this.hotbar.indexOf(blockId);
      if (idx === -1) {
        idx = this.selectedSlot >= 0 ? this.selectedSlot : 0;
        this.hotbar[idx] = blockId;
      }
      this.selectedSlot = idx; // Automatically switches to Placing Mode!
      this.mining.active = false;
      this.mining.progress = 0;
      this.cb.onHudUpdate();
    }

    async startNew(mode) {
      this.mode = mode;
      this.infiniteCheat = false;
      this.worldId = 'w3d_' + Date.now();
      this.worldName = `3D World ${new Date().toLocaleDateString()}`;
      this.timeOfDay = 0.30;
      this.dayCount = 1;

      this.world = new World3D();
      this.world.generate();
      const sp = this.world.findSpawn();
      Object.assign(this.player, {
        x: sp.x, y: sp.y, z: sp.z, vx: 0, vy: 0, vz: 0,
        yaw: 0, pitch: -0.1, flying: false, health: 20, air: 10, fallPeakY: sp.y, hurtFlash: 0
      });
      this.initInventory(mode);

      this.running = true;
      this.paused = false;
      this.resize();
      this.cb.onHudUpdate();
      this.startLoop();

      this.cb.onToast('Checking live Bangladesh weather...');
      await this.weather.initForNewSession();
      this.cb.onHudUpdate();
      this.cb.onToast(
        this.weather.source === 'live-bd'
          ? `Weather synced with Bangladesh (${this.weather.getLabel()})`
          : 'Offline weather mode active'
      );
    }

    loadSave(record) {
      this.mode = record.mode || 'survival';
      this.infiniteCheat = !!record.infiniteCheat;
      this.worldId = record.id;
      this.worldName = record.name || 'Saved 3D World';
      this.timeOfDay = record.timeOfDay ?? 0.3;
      this.dayCount = record.dayCount || 1;

      this.world = new World3D(record.world.seed);
      this.world.deserialize(record.world);

      Object.assign(this.player, record.player || {});
      this.inventory = record.inventory || {};
      this.hotbar = record.hotbar || [1, 4, 9, 21, 24, 35, 36, 37, 38];
      this.selectedSlot = -1; // Start in Mining Mode
      this.weather.state = record.weatherState || 'clear';
      this.weather.source = 'offline';

      this.running = true;
      this.paused = false;
      this.resize();
      this.cb.onHudUpdate();
      this.startLoop();
      this.cb.onToast(`Loaded "${this.worldName}"`);
    }

    buildSaveRecord(customName) {
      this.worldName = (customName || this.worldName || 'Untitled 3D World').trim();
      if (!this.worldId) this.worldId = 'w3d_' + Date.now();
      return {
        id: this.worldId,
        name: this.worldName,
        updatedAt: Date.now(),
        mode: this.mode,
        infiniteCheat: this.infiniteCheat,
        timeOfDay: this.timeOfDay,
        dayCount: this.dayCount,
        weatherState: this.weather.state,
        player: {
          x: this.player.x, y: this.player.y, z: this.player.z,
          yaw: this.player.yaw, pitch: this.player.pitch,
          health: this.player.health, air: this.player.air, flying: this.player.flying
        },
        inventory: this.inventory,
        hotbar: this.hotbar,
        world: this.world.serialize()
      };
    }

    setMode(newMode) {
      this.mode = newMode;
      if (newMode === 'survival') this.player.flying = false;
      this.cb.onHudUpdate();
    }

    runCommand(raw) {
      const cmd = raw.trim().toUpperCase();
      if (cmd === 'INFINITEBLOCKS' || cmd === 'UNLIMITED' || cmd === '/GIVEALL' || cmd === 'GODBLOCKS') {
        this.infiniteCheat = true;
        this.cb.onHudUpdate();
        return { ok: true, msg: '✅ Cheat Active: Unlimited (∞) of all 56 blocks!' };
      }
      if (cmd === '/NOCHEAT' || cmd === 'NOCHEAT') {
        this.infiniteCheat = false;
        this.cb.onHudUpdate();
        return { ok: true, msg: 'Cheat disabled.' };
      }
      if (cmd === '/DAY') { this.timeOfDay = 0.28; return { ok: true, msg: '🌅 Time set to Morning.' }; }
      if (cmd === '/NOON') { this.timeOfDay = 0.50; return { ok: true, msg: '☀️ Time set to Noon.' }; }
      if (cmd === '/NIGHT') { this.timeOfDay = 0.88; return { ok: true, msg: '🌙 Time set to Night.' }; }
      if (cmd === '/CLEAR') { this.weather.setState('clear'); this.cb.onHudUpdate(); return { ok: true, msg: '☀️ Weather set to Clear.' }; }
      if (cmd === '/RAIN') { this.weather.setState('rain'); this.cb.onHudUpdate(); return { ok: true, msg: '🌧️ Weather set to Rain.' }; }
      if (cmd === '/STORM') { this.weather.setState('storm'); this.cb.onHudUpdate(); return { ok: true, msg: '⛈️ Weather set to Storm.' }; }
      if (cmd === '/HEAL') { this.player.health = 20; this.player.air = 10; this.cb.onHudUpdate(); return { ok: true, msg: '❤️ Restored full health & air.' }; }
      return { ok: false, msg: 'Unknown command. Try INFINITEBLOCKS, /day, /night, /rain, /clear, /heal' };
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      this.glCanvas.width = w;
      this.glCanvas.height = h;
      this.fxCanvas.width = window.innerWidth;
      this.fxCanvas.height = window.innerHeight;
    }

    startLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.lastTs = performance.now();
      const step = (ts) => {
        if (!this.running) return;
        const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
        this.lastTs = ts;
        if (!this.paused) this.update(dt);
        this.render();
        this.rafId = requestAnimationFrame(step);
      };
      this.rafId = requestAnimationFrame(step);
    }

    stop() {
      this.running = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (document.pointerLockElement === this.glCanvas) document.exitPointerLock();
    }

    // 3D DDA Raycast from eye along look vector
    raycast(maxDist = 5.5) {
      const p = this.player;
      const ox = p.x, oy = p.y + p.eyeH, oz = p.z;
      const dx = Math.sin(p.yaw) * Math.cos(p.pitch);
      const dy = Math.sin(p.pitch);
      const dz = -Math.cos(p.yaw) * Math.cos(p.pitch);

      let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz);
      const stepX = dx > 0 ? 1 : -1;
      const stepY = dy > 0 ? 1 : -1;
      const stepZ = dz > 0 ? 1 : -1;

      const tDeltaX = dx !== 0 ? Math.abs(1 / dx) : 1e9;
      const tDeltaY = dy !== 0 ? Math.abs(1 / dy) : 1e9;
      const tDeltaZ = dz !== 0 ? Math.abs(1 / dz) : 1e9;

      let tMaxX = dx !== 0 ? ((dx > 0 ? (x + 1 - ox) : (ox - x)) * tDeltaX) : 1e9;
      let tMaxY = dy !== 0 ? ((dy > 0 ? (y + 1 - oy) : (oy - y)) * tDeltaY) : 1e9;
      let tMaxZ = dz !== 0 ? ((dz > 0 ? (z + 1 - oz) : (oz - z)) * tDeltaZ) : 1e9;

      let nx = 0, ny = 0, nz = 0;
      let dist = 0;

      while (dist <= maxDist) {
        const id = this.world.get(x, y, z);
        if (id !== 0) {
          const b = BLOCK_MAP.get(id);
          if (!b.liquid) {
            return { x, y, z, nx, ny, nz, id };
          }
        }
        if (tMaxX < tMaxY) {
          if (tMaxX < tMaxZ) {
            dist = tMaxX; tMaxX += tDeltaX; x += stepX; nx = -stepX; ny = 0; nz = 0;
          } else {
            dist = tMaxZ; tMaxZ += tDeltaZ; z += stepZ; nx = 0; ny = 0; nz = -stepZ;
          }
        } else {
          if (tMaxY < tMaxZ) {
            dist = tMaxY; tMaxY += tDeltaY; y += stepY; nx = 0; ny = -stepY; nz = 0;
          } else {
            dist = tMaxZ; tMaxZ += tDeltaZ; z += stepZ; nx = 0; ny = 0; nz = -stepZ;
          }
        }
      }
      return null;
    }

    getBlockHeight(x, y, z) {
      const id = this.world.get(x, y, z);
      if (id === 0) return 0;
      const b = BLOCK_MAP.get(id);
      if (!b || !b.solid) return 0;
      return b.shape === 'slab' ? 0.5 : 1.0;
    }

    isSolidAt(x, y, z) {
      return this.getBlockHeight(x, y, z) > 0;
    }

    collides(px, py, pz) {
      const hw = this.player.halfW;
      const h = this.player.height;
      const eps = 0.001;
      const minX = Math.floor(px - hw + eps), maxX = Math.floor(px + hw - eps);
      const minY = Math.floor(py + eps), maxY = Math.floor(py + h - eps);
      const minZ = Math.floor(pz - hw + eps), maxZ = Math.floor(pz + hw - eps);

      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          for (let x = minX; x <= maxX; x++) {
            const bh = this.getBlockHeight(x, y, z);
            if (bh > 0 && py + eps < y + bh && py + h - eps > y) {
              return true;
            }
          }
        }
      }
      return false;
    }

    getSupportY(px, py, pz) {
      const hw = this.player.halfW;
      const eps = 0.001;
      const minX = Math.floor(px - hw + eps), maxX = Math.floor(px + hw - eps);
      const minZ = Math.floor(pz - hw + eps), maxZ = Math.floor(pz + hw - eps);
      const y = Math.floor(py + eps);
      let top = y + 1.0;
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          const bh = this.getBlockHeight(x, y, z);
          if (bh > 0) top = y + bh;
        }
      }
      return top;
    }

    update(dt) {
      // Time cycle (~12 minutes full day)
      this.timeOfDay += dt / 720;
      if (this.timeOfDay >= 1) {
        this.timeOfDay -= 1;
        this.dayCount++;
      }
      this.weather.update(dt);

      const p = this.player;
      if (p.hurtFlash > 0) p.hurtFlash = Math.max(0, p.hurtFlash - dt * 2.5);
      if (p.dmgCd > 0) p.dmgCd = Math.max(0, p.dmgCd - dt);

      // Movement input vector relative to yaw
      let fwd = 0, strafe = 0;
      if (this.keys['KeyW'] || this.keys['ArrowUp'] || this.touch.fwd) fwd += 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown'] || this.touch.back) fwd -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight'] || this.touch.right) strafe += 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft'] || this.touch.left) strafe -= 1;

      const mag = Math.hypot(fwd, strafe);
      if (mag > 0) { fwd /= mag; strafe /= mag; }

      // Water / Lava check
      const feetBlock = this.world.get(Math.floor(p.x), Math.floor(p.y + 0.2), Math.floor(p.z));
      const headBlock = this.world.get(Math.floor(p.x), Math.floor(p.y + p.eyeH), Math.floor(p.z));
      p.inWater = (feetBlock === 38 || headBlock === 38);
      p.headInWater = (headBlock === 38);
      const inLava = (feetBlock === 39 || headBlock === 39);

      const speed = p.flying ? 8.2 : (p.inWater ? 3.0 : 4.6);
      const sinY = Math.sin(p.yaw), cosY = Math.cos(p.yaw);
      const wishVx = (fwd * sinY + strafe * cosY) * speed;
      const wishVz = (fwd * -cosY + strafe * sinY) * speed;

      const accel = p.onGround || p.flying ? 18 : 8;
      p.vx += (wishVx - p.vx) * Math.min(1, accel * dt);
      p.vz += (wishVz - p.vz) * Math.min(1, accel * dt);

      const jumpPressed = this.keys['Space'] || this.touch.jump;
      const downPressed = this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touch.down;

      // Vertical physics (REAL 1.35-block jump height!)
      if (p.flying) {
        p.vy = 0;
        if (jumpPressed) p.vy = 7.0;
        if (downPressed) p.vy = -7.0;
        p.fallPeakY = p.y;
      } else if (p.inWater) {
        p.vy -= 10.0 * dt;
        if (jumpPressed) {
          // Strong enough to swim up and hop onto a 1-block riverbank!
          p.vy = p.headInWater ? 4.4 : 6.4;
        }
        p.vy = Math.max(-4.5, Math.min(6.4, p.vy));
        p.fallPeakY = p.y;
      } else {
        // Gravity = 28, Jump Velocity = 8.7 -> peak = 8.7^2 / (2*28) = 1.35 blocks!
        if (jumpPressed && p.onGround) {
          p.vy = 8.7;
          p.onGround = false;
        }
        p.vy = Math.max(-28.0, p.vy - 28.0 * dt);
      }

      // Axis-separated AABB resolution (X, Z, Y) with smooth 0.5-block Slab step-up!
      const nextX = p.x + p.vx * dt;
      if (nextX > 0.5 && nextX < WX - 0.5) {
        if (!this.collides(nextX, p.y, p.z)) {
          p.x = nextX;
        } else if ((p.onGround || p.inWater) && !this.collides(nextX, p.y + 0.52, p.z)) {
          p.x = nextX;
          p.y += 0.52;
        } else {
          p.vx = 0;
        }
      } else {
        p.vx = 0;
      }

      const nextZ = p.z + p.vz * dt;
      if (nextZ > 0.5 && nextZ < WZ - 0.5) {
        if (!this.collides(p.x, p.y, nextZ)) {
          p.z = nextZ;
        } else if ((p.onGround || p.inWater) && !this.collides(p.x, p.y + 0.52, nextZ)) {
          p.z = nextZ;
          p.y += 0.52;
        } else {
          p.vz = 0;
        }
      } else {
        p.vz = 0;
      }

      const wasGrounded = p.onGround;
      p.onGround = false;
      const nextY = p.y + p.vy * dt;
      if (!this.collides(p.x, nextY, p.z)) {
        p.y = nextY;
        if (p.y > p.fallPeakY) p.fallPeakY = p.y;
      } else {
        if (p.vy < 0) {
          // Landed on top of block or half-height slab
          p.y = this.getSupportY(p.x, nextY, p.z) + 0.0005;
          p.onGround = true;
          if (!wasGrounded && this.mode === 'survival' && !p.inWater) {
            const drop = p.fallPeakY - p.y;
            if (drop > 3.6) {
              this.damagePlayer(Math.floor((drop - 3.0) * 1.4));
            }
          }
          p.fallPeakY = p.y;
        } else if (p.vy > 0) {
          // Bonked ceiling
          p.y = Math.floor(nextY + p.height) - p.height - 0.002;
        }
        p.vy = 0;
      }

      // Survival hazards
      if (this.mode === 'survival') {
        if (inLava && p.dmgCd <= 0) {
          this.damagePlayer(4);
          p.dmgCd = 0.65;
        }
        if (p.headInWater) {
          p.air = Math.max(0, p.air - dt * 1.25);
          if (p.air <= 0 && p.dmgCd <= 0) {
            this.damagePlayer(2);
            p.dmgCd = 1.0;
          }
        } else {
          p.air = Math.min(10, p.air + dt * 3.5);
        }
      } else {
        p.health = 20;
        p.air = 10;
      }

      // Continuous mining when holding in Mining Mode
      if (this.mining.active && !this.isPlacingMode()) {
        this.updateMining(dt);
      } else {
        this.mining.progress = 0;
      }

      // Sand & Gravel 3D gravity tick
      this.physicsTick += dt;
      if (this.physicsTick >= 0.16) {
        this.physicsTick = 0;
        this.tickGravityBlocks();
      }
    }

    damagePlayer(amt) {
      if (this.mode !== 'survival' || amt <= 0) return;
      this.player.health = Math.max(0, this.player.health - amt);
      this.player.hurtFlash = 0.85;
      if (this.player.health <= 0) {
        const sp = this.world.findSpawn();
        Object.assign(this.player, { x: sp.x, y: sp.y, z: sp.z, vx: 0, vy: 0, vz: 0, health: 20, air: 10, fallPeakY: sp.y });
        this.cb.onToast('💀 You died! Respawned at surface.');
      }
      this.cb.onHudUpdate();
    }

    updateMining(dt) {
      const hit = this.raycast();
      if (!hit) { this.mining.progress = 0; return; }
      const b = BLOCK_MAP.get(hit.id);
      if (!b || (b.hardness < 0 && this.mode !== 'creative')) {
        this.mining.progress = 0;
        return;
      }
      if (this.mining.x !== hit.x || this.mining.y !== hit.y || this.mining.z !== hit.z) {
        this.mining.x = hit.x; this.mining.y = hit.y; this.mining.z = hit.z;
        this.mining.progress = 0;
      }
      const dur = this.mode === 'creative' ? 0.04 : Math.max(0.15, b.hardness * 0.62);
      this.mining.progress += dt / dur;
      if (this.mining.progress >= 1) {
        this.breakBlock(hit.x, hit.y, hit.z);
        this.mining.progress = 0;
      }
    }

    breakBlock(x, y, z) {
      const id = this.world.get(x, y, z);
      if (id === 0) return;
      const b = BLOCK_MAP.get(id);
      if (b.hardness < 0 && this.mode !== 'creative') return;
      this.world.set(x, y, z, 0, true);
      if (!this.hasInfinite()) {
        const dropId = b.drop || id;
        this.inventory[dropId] = (this.inventory[dropId] || 0) + 1;
        // Put newly mined block into an empty hotbar slot if not already there
        if (!this.hotbar.includes(dropId)) {
          const emptyIdx = this.hotbar.findIndex(hid => (this.inventory[hid] || 0) === 0);
          if (emptyIdx !== -1) this.hotbar[emptyIdx] = dropId;
        }
      }
      this.cb.onHudUpdate();
    }

    placeOrInteract() {
      const hit = this.raycast();
      if (!hit) return;

      // Detonate TNT when clicking/tapping it!
      if (hit.id === 37) {
        this.detonateTNT(hit.x, hit.y, hit.z);
        return;
      }

      if (!this.isPlacingMode()) return;
      const blockId = this.hotbar[this.selectedSlot];
      if (!blockId) return;
      if (!this.hasInfinite() && (this.inventory[blockId] || 0) <= 0) {
        this.cb.onToast('Out of this block! Mine more or type INFINITEBLOCKS.');
        return;
      }

      const px = hit.x + hit.nx;
      const py = hit.y + hit.ny;
      const pz = hit.z + hit.nz;
      if (!this.world.inBounds(px, py, pz)) return;
      const existing = this.world.get(px, py, pz);
      if (existing !== 0 && !BLOCK_MAP.get(existing).liquid) return;

      // Prevent placing solid block inside player AABB
      const b = BLOCK_MAP.get(blockId);
      if (b.solid) {
        const pl = this.player;
        const overlapX = (px + 1 > pl.x - pl.halfW) && (px < pl.x + pl.halfW);
        const overlapY = (py + 1 > pl.y) && (py < pl.y + pl.height);
        const overlapZ = (pz + 1 > pl.z - pl.halfW) && (pz < pl.z + pl.halfW);
        if (overlapX && overlapY && overlapZ) return;
      }

      this.world.set(px, py, pz, blockId, true);
      if (!this.hasInfinite()) {
        this.inventory[blockId] = Math.max(0, (this.inventory[blockId] || 0) - 1);
      }
      this.cb.onHudUpdate();
    }

    detonateTNT(cx, cy, cz) {
      const rad = 3.2;
      for (let dy = -3; dy <= 3; dy++) {
        for (let dz = -3; dz <= 3; dz++) {
          for (let dx = -3; dx <= 3; dx++) {
            if (Math.hypot(dx, dy, dz) <= rad) {
              const bx = cx + dx, by = cy + dy, bz = cz + dz;
              if (!this.world.inBounds(bx, by, bz)) continue;
              const id = this.world.get(bx, by, bz);
              if (id !== 0 && id !== 5 && id !== 25) {
                this.world.set(bx, by, bz, 0, true);
              }
            }
          }
        }
      }
      const dist = Math.hypot(this.player.x - cx, this.player.y - cy, this.player.z - cz);
      if (dist < 4.5 && this.mode === 'survival') {
        this.damagePlayer(Math.ceil((4.5 - dist) * 2.2));
      }
      this.cb.onToast('💥 BOOM!');
    }

    tickGravityBlocks() {
      const px = Math.floor(this.player.x), pz = Math.floor(this.player.z);
      const minX = Math.max(0, px - 14), maxX = Math.min(WX - 1, px + 14);
      const minZ = Math.max(0, pz - 14), maxZ = Math.min(WZ - 1, pz + 14);
      for (let y = 1; y < WY - 1; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          for (let x = minX; x <= maxX; x++) {
            const id = this.world.get(x, y, z);
            if (id === 6 || id === 7) {
              const below = this.world.get(x, y - 1, z);
              if (below === 0 || below === 38 || below === 39) {
                this.world.set(x, y, z, 0, true);
                this.world.set(x, y - 1, z, id, true);
              }
            }
          }
        }
      }
    }

    getSkyColors() {
      const t = this.timeOfDay;
      // Daylight curve: 0.25 sunrise, 0.5 noon, 0.75 sunset, 0/1 midnight
      const sun = Math.sin((t - 0.25) * Math.PI * 2);
      let daylight = Math.max(0.24, Math.min(1.0, (sun + 0.35) * 0.95));
      if (this.weather.state === 'cloudy') daylight *= 0.88;
      if (this.weather.state === 'rain') daylight *= 0.78;
      if (this.weather.state === 'storm') daylight *= 0.66;

      let r, g, b;
      if (sun > 0.15) {
        r = 0.45; g = 0.74; b = 0.96; // Day sky
      } else if (sun > -0.15) {
        const k = (sun + 0.15) / 0.30;
        r = 0.10 + k * 0.78; g = 0.12 + k * 0.44; b = 0.24 + k * 0.40; // Sunrise/Sunset
      } else {
        r = 0.05; g = 0.07; b = 0.16; // Night
      }

      if (this.weather.state === 'rain' || this.weather.state === 'storm') {
        r *= 0.65; g *= 0.70; b *= 0.78;
      }
      return { r, g, b, daylight };
    }

    getFormattedTime() {
      const hrs = Math.floor(this.timeOfDay * 24);
      const mins = Math.floor((this.timeOfDay * 24 - hrs) * 60);
      const ampm = hrs >= 12 ? 'PM' : 'AM';
      const h12 = hrs % 12 || 12;
      return `Day ${this.dayCount} • ${h12}:${String(mins).padStart(2, '0')} ${ampm}`;
    }

    render() {
      const sky = this.getSkyColors();
      const hit = this.raycast();
      const cam = {
        x: this.player.x,
        y: this.player.y + this.player.eyeH,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch
      };
      this.renderer.render(this.world, cam, sky, hit);
      this.renderFX(hit);
    }

    renderFX(hit) {
      const ctx = this.fx;
      const w = this.fxCanvas.width, h = this.fxCanvas.height;
      ctx.clearRect(0, 0, w, h);

      // Underwater tint
      if (this.player.headInWater) {
        ctx.fillStyle = 'rgba(20, 95, 200, 0.34)';
        ctx.fillRect(0, 0, w, h);
      }

      // Rain / Storm streaks
      if (this.weather.state === 'rain' || this.weather.state === 'storm') {
        ctx.strokeStyle = this.weather.state === 'storm' ? 'rgba(200,220,255,0.65)' : 'rgba(180,210,255,0.48)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (const d of this.weather.drops) {
          const rx = d.x * w, ry = d.y * h;
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3, ry + d.len);
        }
        ctx.stroke();
      }
      if (this.weather.lightningAlpha > 0) {
        ctx.fillStyle = `rgba(255,255,255,${this.weather.lightningAlpha})`;
        ctx.fillRect(0, 0, w, h);
      }

      // Damage vignette
      if (this.player.hurtFlash > 0) {
        ctx.fillStyle = `rgba(220, 30, 30, ${this.player.hurtFlash * 0.38})`;
        ctx.fillRect(0, 0, w, h);
      }

      // Crosshair
      const cx = w / 2, cy = h / 2;
      ctx.strokeStyle = this.isPlacingMode() ? '#6bd448' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy);
      ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8);
      ctx.stroke();

      // Mining progress ring around crosshair
      if (this.mining.progress > 0 && hit) {
        ctx.strokeStyle = '#ff9800';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 16, -Math.PI / 2, -Math.PI / 2 + this.mining.progress * Math.PI * 2);
        ctx.stroke();
      }
    }

    bindInputs() {
      window.addEventListener('resize', () => { if (this.running) this.resize(); });

      window.addEventListener('keydown', e => {
        if (!this.running || this.paused) return;
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

        if (e.code === 'Space') {
          if (this.mode === 'creative' && !this.keys['Space']) {
            const now = performance.now();
            if (now - this.lastSpaceTap < 300) {
              this.player.flying = !this.player.flying;
              this.cb.onToast(this.player.flying ? '🪽 Flight ON' : 'Flight OFF');
            }
            this.lastSpaceTap = now;
          }
          e.preventDefault();
        }
        this.keys[e.code] = true;

        if (e.key === '0' || e.code === 'KeyQ') {
          this.selectMineMode();
        } else if (e.key >= '1' && e.key <= '9') {
          this.selectHotbarSlot(parseInt(e.key, 10) - 1);
        }
      });

      window.addEventListener('keyup', e => { this.keys[e.code] = false; });

      // Pointer Lock for Desktop 3D Look
      document.addEventListener('pointerlockchange', () => {
        this.pointerLocked = (document.pointerLockElement === this.glCanvas);
        const hint = document.getElementById('pointer-hint');
        if (hint) hint.classList.toggle('hidden', this.pointerLocked || !this.running);
      });

      let draggingDesktop = false;
      let lastMX = 0, lastMY = 0;

      this.glCanvas.addEventListener('contextmenu', e => e.preventDefault());

      this.glCanvas.addEventListener('mousedown', e => {
        if (!this.running || this.paused) return;
        if (!this.pointerLocked && this.glCanvas.requestPointerLock) {
          this.glCanvas.requestPointerLock();
        }
        if (e.button === 0) {
          if (this.isPlacingMode()) {
            this.placeOrInteract();
          } else {
            this.mining.active = true;
          }
          draggingDesktop = true;
          lastMX = e.clientX; lastMY = e.clientY;
        } else if (e.button === 2) {
          this.placeOrInteract();
        }
      });

      window.addEventListener('mousemove', e => {
        if (!this.running || this.paused) return;
        if (this.pointerLocked) {
          this.player.yaw += e.movementX * 0.0026;
          this.player.pitch = Math.max(-1.48, Math.min(1.48, this.player.pitch - e.movementY * 0.0026));
        } else if (draggingDesktop) {
          const dx = e.clientX - lastMX, dy = e.clientY - lastMY;
          lastMX = e.clientX; lastMY = e.clientY;
          this.player.yaw += dx * 0.005;
          this.player.pitch = Math.max(-1.48, Math.min(1.48, this.player.pitch - dy * 0.005));
        }
      });

      window.addEventListener('mouseup', () => {
        this.mining.active = false;
        draggingDesktop = false;
      });

      this.glCanvas.addEventListener('wheel', e => {
        if (!this.running || this.paused) return;
        const total = this.hotbar.length + 1; // -1..8
        const cur = this.selectedSlot + 1;
        const next = (cur + (e.deltaY > 0 ? 1 : -1) + total) % total;
        this.selectedSlot = next - 1;
        this.mining.active = false;
        this.cb.onHudUpdate();
      }, { passive: true });

      // Smartphone Touch Look + Hold-to-Mine / Tap-to-Place
      let lookTouchId = null;
      let startTX = 0, startTY = 0, lastTX = 0, lastTY = 0, movedDist = 0, touchStartTs = 0;

      this.glCanvas.addEventListener('touchstart', e => {
        if (!this.running || this.paused) return;
        e.preventDefault();
        if (lookTouchId === null && e.changedTouches.length > 0) {
          const t = e.changedTouches[0];
          lookTouchId = t.identifier;
          startTX = lastTX = t.clientX;
          startTY = lastTY = t.clientY;
          movedDist = 0;
          touchStartTs = performance.now();
          if (!this.isPlacingMode()) {
            this.mining.active = true; // Hold to mine in Mining Mode!
          }
        }
      }, { passive: false });

      this.glCanvas.addEventListener('touchmove', e => {
        if (!this.running || this.paused) return;
        e.preventDefault();
        for (const t of e.changedTouches) {
          if (t.identifier === lookTouchId) {
            const dx = t.clientX - lastTX;
            const dy = t.clientY - lastTY;
            movedDist += Math.hypot(dx, dy);
            lastTX = t.clientX; lastTY = t.clientY;
            this.player.yaw += dx * 0.0055;
            this.player.pitch = Math.max(-1.48, Math.min(1.48, this.player.pitch - dy * 0.0055));
            // Cancel mining if user is swiping to look around
            if (movedDist > 16) this.mining.active = false;
          }
        }
      }, { passive: false });

      const endTouch = e => {
        for (const t of e.changedTouches) {
          if (t.identifier === lookTouchId) {
            const elapsed = performance.now() - touchStartTs;
            if (movedDist < 16 && elapsed < 360 && this.isPlacingMode()) {
              this.placeOrInteract();
            }
            this.mining.active = false;
            lookTouchId = null;
          }
        }
      };
      this.glCanvas.addEventListener('touchend', endTouch);
      this.glCanvas.addEventListener('touchcancel', endTouch);
    }
  }

  /* -------------------- 7. UI CONTROLLER & PWA BOOTSTRAP -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const screens = {
      menu: document.getElementById('screen-menu'),
      saves: document.getElementById('screen-saves'),
      help: document.getElementById('screen-help'),
      game: document.getElementById('screen-game')
    };

    function showScreen(name) {
      Object.values(screens).forEach(s => s.classList.remove('active'));
      screens[name].classList.add('active');
    }

    // PWA Service Worker & Install Prompt
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    let deferredPrompt = null;
    const btnInstall = document.getElementById('btn-install-pwa');
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPrompt = e;
      btnInstall.classList.remove('hidden');
    });
    btnInstall.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      btnInstall.classList.add('hidden');
    });

    // Toast helper
    const toastEl = document.getElementById('game-toast');
    let toastTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 3200);
    }

    // Initialize 3D Game
    const game = new Game3D(
      document.getElementById('gl-canvas'),
      document.getElementById('fx-canvas'),
      { onHudUpdate: () => renderHUD(), onToast: showToast }
    );

    // HUD & Hotbar Elements
    const hudMode = document.getElementById('hud-mode');
    const hudAction = document.getElementById('hud-action');
    const hudCheat = document.getElementById('hud-cheat-badge');
    const hudTime = document.getElementById('hud-time');
    const hudWeather = document.getElementById('hud-weather');
    const hudHearts = document.getElementById('hud-hearts');
    const hudAir = document.getElementById('hud-air');
    const hotbarEl = document.getElementById('hotbar');
    const touchFly = document.getElementById('touch-fly');
    const touchDown = document.getElementById('touch-down');

    function renderHUD() {
      const isCreative = game.mode === 'creative';
      hudMode.textContent = isCreative ? 'CREATIVE' : 'SURVIVAL';
      hudMode.className = 'badge ' + (isCreative ? 'badge-creative' : 'badge-survival');
      hudCheat.classList.toggle('hidden', !game.infiniteCheat);

      if (game.isPlacingMode()) {
        const b = BLOCK_MAP.get(game.hotbar[game.selectedSlot]);
        hudAction.textContent = `🧱 PLACE: ${b ? b.name : 'Block'}`;
        hudAction.className = 'badge badge-place';
      } else {
        hudAction.textContent = '⛏️ MINING MODE';
        hudAction.className = 'badge badge-mine';
      }

      hudTime.textContent = game.getFormattedTime();
      hudWeather.textContent = game.weather.getLabel();

      if (isCreative) {
        hudHearts.textContent = '';
        hudAir.classList.add('hidden');
        touchFly.classList.remove('hidden');
        touchDown.classList.toggle('hidden', !game.player.flying);
      } else {
        const full = Math.ceil(game.player.health / 2);
        hudHearts.textContent = '❤️'.repeat(full) + '🖤'.repeat(Math.max(0, 10 - full));
        if (game.player.air < 9.9) {
          hudAir.classList.remove('hidden');
          hudAir.textContent = '🫧'.repeat(Math.ceil(game.player.air));
        } else {
          hudAir.classList.add('hidden');
        }
        touchFly.classList.add('hidden');
        touchDown.classList.add('hidden');
      }

      // Render Hotbar: Dedicated Mine Hand slot + 9 Block slots
      hotbarEl.innerHTML = '';

      const mineSlot = document.createElement('div');
      mineSlot.className = 'hotbar-slot mine-slot' + (!game.isPlacingMode() ? ' selected' : '');
      mineSlot.title = 'Mining Mode (Default) [0]';
      mineSlot.innerHTML = `<span class="slot-key">0</span>⛏️`;
      mineSlot.addEventListener('click', e => {
        e.stopPropagation();
        game.selectMineMode();
      });
      hotbarEl.appendChild(mineSlot);

      game.hotbar.forEach((blockId, idx) => {
        const b = BLOCK_MAP.get(blockId);
        const slot = document.createElement('div');
        slot.className = 'hotbar-slot' + (game.selectedSlot === idx ? ' selected' : '');
        slot.title = `${b ? b.name : ''} [${idx + 1}]`;
        const qty = game.hasInfinite() ? '∞' : (game.inventory[blockId] || 0);
        slot.innerHTML = `
          <span class="slot-key">${idx + 1}</span>
          <img src="${iconUrls[blockId]}" alt="${b ? b.name : ''}" />
          <span class="slot-count">${qty}</span>
        `;
        slot.addEventListener('click', e => {
          e.stopPropagation();
          game.selectHotbarSlot(idx);
        });
        hotbarEl.appendChild(slot);
      });
    }

    setInterval(() => {
      if (game.running && !game.paused) {
        hudTime.textContent = game.getFormattedTime();
        hudWeather.textContent = game.weather.getLabel();
      }
    }, 1000);

    // Main Menu Navigation
    const modalNew = document.getElementById('modal-new-game');
    document.getElementById('btn-new-game').addEventListener('click', () => modalNew.classList.remove('hidden'));

    let chosenMode = 'survival';
    document.querySelectorAll('.mode-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        chosenMode = card.dataset.mode;
      });
    });

    document.getElementById('btn-launch-new').addEventListener('click', () => {
      modalNew.classList.add('hidden');
      showScreen('game');
      game.startNew(chosenMode);
    });

    // Saved Games Screen
    async function refreshSaves() {
      const listEl = document.getElementById('saves-list');
      const saves = await Storage.listWorlds();
      if (!saves.length) {
        listEl.innerHTML = `<div class="empty-state"><h3>No Saved 3D Worlds Yet</h3><p>Start a new game, tap Pause (⏸), and save your session with a custom name.</p></div>`;
        return;
      }
      listEl.innerHTML = '';
      saves.forEach(s => {
        const item = document.createElement('div');
        item.className = 'save-item';
        const dStr = new Date(s.updatedAt).toLocaleString();
        item.innerHTML = `
          <div class="save-meta">
            <h3>${s.name}</h3>
            <p>${(s.mode || 'survival').toUpperCase()} • Day ${s.dayCount || 1} • Saved ${dStr}</p>
          </div>
          <div class="save-actions">
            <button class="btn btn-primary btn-sm btn-load">▶ Play</button>
            <button class="btn btn-danger btn-sm btn-del">🗑️</button>
          </div>
        `;
        item.querySelector('.btn-load').addEventListener('click', () => {
          showScreen('game');
          game.loadSave(s);
        });
        item.querySelector('.btn-del').addEventListener('click', async () => {
          if (confirm(`Delete "${s.name}"?`)) {
            await Storage.deleteWorld(s.id);
            refreshSaves();
          }
        });
        listEl.appendChild(item);
      });
    }

    document.getElementById('btn-saved-games').addEventListener('click', () => {
      showScreen('saves');
      refreshSaves();
    });
    document.getElementById('btn-saves-back').addEventListener('click', () => showScreen('menu'));

    // Help & Block Encyclopedia
    const helpGrid = document.getElementById('help-blocks-grid');
    const helpSearch = document.getElementById('help-search');
    const helpCat = document.getElementById('help-category');

    function renderHelp() {
      const q = helpSearch.value.trim().toLowerCase();
      const cat = helpCat.value;
      helpGrid.innerHTML = '';
      PLACEABLE_BLOCKS.filter(b => {
        if (cat !== 'ALL' && b.cat !== cat) return false;
        if (q && !(b.name.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q) || b.use.toLowerCase().includes(q))) return false;
        return true;
      }).forEach(b => {
        const card = document.createElement('div');
        card.className = 'block-card';
        card.innerHTML = `
          <img src="${iconUrls[b.id]}" alt="${b.name}" />
          <div class="block-card-body">
            <h4>${b.name} <span class="cat-tag">${b.cat}</span></h4>
            <p>${b.desc}</p>
            <p class="block-use"><strong>Use:</strong> ${b.use}</p>
          </div>
        `;
        helpGrid.appendChild(card);
      });
    }

    document.getElementById('btn-help').addEventListener('click', () => {
      showScreen('help');
      renderHelp();
    });
    document.getElementById('btn-help-back').addEventListener('click', () => showScreen('menu'));
    helpSearch.addEventListener('input', renderHelp);
    helpCat.addEventListener('change', renderHelp);

    // Pause, Save, Inventory & Cheat Modals
    const modalPause = document.getElementById('modal-pause');
    const modalInv = document.getElementById('modal-inventory');
    const modalCheat = document.getElementById('modal-cheat');
    const inputSaveName = document.getElementById('input-save-name');
    const saveStatus = document.getElementById('save-status');

    function openPause() {
      if (!game.running) return;
      game.paused = true;
      if (document.pointerLockElement) document.exitPointerLock();
      inputSaveName.value = game.worldName || 'My 3D World';
      saveStatus.textContent = '';
      modalPause.classList.remove('hidden');
    }

    function resumeGame() {
      modalPause.classList.add('hidden');
      modalInv.classList.add('hidden');
      modalCheat.classList.add('hidden');
      game.paused = false;
    }

    document.getElementById('btn-pause').addEventListener('click', openPause);
    document.getElementById('btn-pause-close').addEventListener('click', resumeGame);
    document.getElementById('btn-resume').addEventListener('click', resumeGame);

    document.getElementById('btn-do-save').addEventListener('click', async () => {
      const name = inputSaveName.value.trim() || 'Untitled 3D World';
      try {
        await Storage.saveWorld(game.buildSaveRecord(name));
        saveStatus.textContent = `✅ Saved "${name}"!`;
      } catch (_) {
        saveStatus.textContent = '❌ Could not save world.';
      }
    });

    document.getElementById('btn-switch-mode').addEventListener('click', () => {
      const next = game.mode === 'survival' ? 'creative' : 'survival';
      game.setMode(next);
      showToast(`Switched to ${next.toUpperCase()} mode`);
      resumeGame();
    });

    document.getElementById('btn-exit-menu').addEventListener('click', () => {
      modalPause.classList.add('hidden');
      game.stop();
      showScreen('menu');
    });

    // Inventory Modal
    const invGrid = document.getElementById('inventory-grid');
    const invSearch = document.getElementById('inv-search');

    function renderInventory() {
      const q = invSearch.value.trim().toLowerCase();
      invGrid.innerHTML = '';
      PLACEABLE_BLOCKS.filter(b => !q || b.name.toLowerCase().includes(q)).forEach(b => {
        const qty = game.hasInfinite() ? '∞' : (game.inventory[b.id] || 0);
        const item = document.createElement('div');
        item.className = 'inv-item';
        item.innerHTML = `
          <img src="${iconUrls[b.id]}" alt="${b.name}" />
          <div class="inv-item-name">${b.name}</div>
          <div class="inv-item-qty">${qty}</div>
        `;
        item.addEventListener('click', () => {
          game.equipBlockFromInventory(b.id);
          resumeGame();
          showToast(`🧱 Placing Mode: ${b.name}`);
        });
        invGrid.appendChild(item);
      });
    }

    document.getElementById('btn-inventory').addEventListener('click', () => {
      if (!game.running) return;
      game.paused = true;
      if (document.pointerLockElement) document.exitPointerLock();
      invSearch.value = '';
      renderInventory();
      modalInv.classList.remove('hidden');
    });
    invSearch.addEventListener('input', renderInventory);

    // Cheat Modal
    const inputCheat = document.getElementById('input-cheat');
    const cheatFeedback = document.getElementById('cheat-feedback');

    function openCheat() {
      if (!game.running) return;
      game.paused = true;
      if (document.pointerLockElement) document.exitPointerLock();
      cheatFeedback.textContent = '';
      inputCheat.value = '';
      modalCheat.classList.remove('hidden');
      setTimeout(() => inputCheat.focus(), 50);
    }

    function applyCheat() {
      const res = game.runCommand(inputCheat.value);
      cheatFeedback.textContent = res.msg;
      if (res.ok) {
        inputCheat.value = '';
        showToast(res.msg);
      }
    }

    document.getElementById('btn-cheat').addEventListener('click', openCheat);
    document.getElementById('btn-apply-cheat').addEventListener('click', applyCheat);
    inputCheat.addEventListener('keydown', e => { if (e.key === 'Enter') applyCheat(); });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.close).classList.add('hidden');
        if (game.running) game.paused = false;
      });
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', e => {
      if (!game.running) return;
      if (e.key === 'Escape') {
        if (!modalInv.classList.contains('hidden') || !modalCheat.classList.contains('hidden')) {
          resumeGame();
        } else if (!modalPause.classList.contains('hidden')) {
          resumeGame();
        } else {
          openPause();
        }
      } else if (document.activeElement.tagName !== 'INPUT') {
        if (e.key.toLowerCase() === 'e') {
          if (modalInv.classList.contains('hidden')) document.getElementById('btn-inventory').click();
          else resumeGame();
        } else if (e.key.toLowerCase() === 't' || e.key === '/') {
          e.preventDefault();
          openCheat();
        }
      }
    });

    // Mobile Touch D-Pad & Jump/Fly Bindings
    function bindHold(el, prop) {
      const on = e => { e.preventDefault(); game.touch[prop] = true; };
      const off = e => { e.preventDefault(); game.touch[prop] = false; };
      el.addEventListener('touchstart', on, { passive: false });
      el.addEventListener('touchend', off, { passive: false });
      el.addEventListener('touchcancel', off, { passive: false });
      el.addEventListener('mousedown', on);
      el.addEventListener('mouseup', off);
      el.addEventListener('mouseleave', off);
    }

    bindHold(document.getElementById('touch-fwd'), 'fwd');
    bindHold(document.getElementById('touch-back'), 'back');
    bindHold(document.getElementById('touch-left'), 'left');
    bindHold(document.getElementById('touch-right'), 'right');
    bindHold(document.getElementById('touch-jump'), 'jump');
    bindHold(document.getElementById('touch-down'), 'down');

    touchFly.addEventListener('click', () => {
      if (game.mode !== 'creative') return;
      game.player.flying = !game.player.flying;
      renderHUD();
      showToast(game.player.flying ? '🪽 Flight ON' : 'Flight OFF');
    });
  });
})();
