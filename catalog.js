/* Product identity is separate from photography. null means unconfirmed. */
window.StoreCatalog = Object.freeze({
  collection: { id: 'little-friends', name: 'The Little Friends Collection', shopifyHandle: null },
  products: [
    {
      id: 'bubble-highland-cow', name: 'Bubble Highland Cow', shortName: 'Highland Cow', type: 'bubble', typeName: 'Bubble plush', color: 'Beige', swatch: '#c9b192', card: 'assets/studio-angle-cow.png',
      description: 'A tousled forelock, a round little face and warm beige tones. Meet the Highland cow in our Little Friends collection.',
      identity: '泡泡玩偶：米色毛绒高地牛。名称来自用户确认；不据此推断吹泡泡、行走或其他功能。',
      details: 'Beige Highland cow character with a shaggy forelock, brown horns and brown hoof pads. “Bubble” is the working product name; operating features are still to be confirmed.',
      photos: [
        ['assets/cow-01.jpg', 'A quiet moment', 'Highland cow plush held on a lap by a window'],
        ['assets/cow-02.jpg', 'A little gift', 'The same beige Highland cow in a gift-giving scene'],
        ['assets/cow-03.jpg', 'A closer look', 'The same Highland cow being moved by hand'],
        ['assets/cow-05.jpg', 'The little details', 'Close views of the forelock, muzzle and hoof pads'],
        ['assets/cow-06.jpg', 'Story time', 'The same Highland cow beside a child reading']
      ],
      imageNote: 'Styled product artwork. The scenes do not establish size, age suitability or operating features.',
      price: null, size: null, includedItems: null, shopify: { handle: null, productId: null, variantId: null }
    },
    {
      id: 'pink-axolotl', name: 'Pink Axolotl', shortName: 'Pink Axolotl', type: 'glow', typeName: 'Glow plush', color: 'Pink', swatch: '#edafc8', card: 'assets/studio-angle-axolotl.png',
      description: 'Pink cheeks, little side gills and a friendly face. A bright little personality in the Little Friends collection.',
      identity: '已确认粉色蝾螈夜光玩偶，与白色幽灵是两个独立商品。',
      details: 'Pink axolotl character with dark pink side gills, embroidered facial details and a pale belly. Glow appearance is illustrated in the supplied imagery; final use instructions and included accessories are pending.',
      photos: [['assets/axolotl.jpg', 'Day & night reference', 'Pink axolotl in supplied daylight and glow reference'], ['assets/axolotl-play.jpg', 'Illustrated play scene', 'Supplied artwork showing a light pen beside the axolotl'], ['assets/axolotl-detail.jpg', 'Character details', 'Pink axolotl face and fabric artwork']],
      imageNote: 'Supplied reference and styled artwork. Glow intensity, accessories and use instructions remain to be confirmed.',
      price: null, size: null, includedItems: null, shopify: { handle: null, productId: null, variantId: null }
    },
    {
      id: 'white-ghost', name: 'White Ghost', shortName: 'White Ghost', type: 'glow', typeName: 'Glow plush', color: 'White', swatch: '#f4f0e9', card: 'assets/studio-angle-ghost.png',
      description: 'A wavy little outline and rosy cheeks. Our white ghost brings its own playful personality to the Little Friends collection.',
      identity: '已确认白色幽灵夜光玩偶，与粉色蝾螈是两个独立商品。',
      details: 'White ghost character with little raised arms, dark eyes and pink cheeks. Glow appearance is illustrated in the supplied imagery; final use instructions and included accessories are pending.',
      photos: [['assets/ghost.jpg', 'Day & night reference', 'White ghost in supplied daylight and glow reference'], ['assets/ghost-play.jpg', 'Illustrated play scene', 'Supplied artwork showing a light pen beside the ghost'], ['assets/ghost-detail.jpg', 'Character details', 'White ghost face and fabric artwork']],
      imageNote: 'Supplied reference and styled artwork. Glow intensity, accessories and use instructions remain to be confirmed.',
      price: null, size: null, includedItems: null, shopify: { handle: null, productId: null, variantId: null }
    }
  ]
});
