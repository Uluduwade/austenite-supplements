// Product photos are transparent 800x800 cutouts in /public/products, named by product id (e.g. img: '/products/iso-xp.webp')
// To show a different photo per flavour, add flavourImg keyed by the exact flavour name (see `flavourImages` below).
export const CATEGORIES = ['All', 'Protein', 'Performance', 'Wellness', 'Fat Burners', 'Accessories']
const base = [
  { id: 'iso-xp', name: 'ISO XP', cat: 'Protein', price: 40000, gbp: 80, size: '1.8kg', flavours: ['Chocolate Dessert', 'Vanilla'], img: '/products/iso-xp.webp', desc: 'Ultra-clean whey isolate for lean muscle recovery.' },
  { id: 'essential-protein', name: 'Essential Protein', cat: 'Protein', price: 25000, gbp: 30, size: '1.6kg', flavours: ['Double Chocolate'], img: '/products/essential-protein.webp', desc: 'Complete everyday protein with 22g per serving.' },
  { id: 'critical-whey', name: 'Critical Whey', cat: 'Protein', price: 28000, gbp: 62, size: '2kg', flavours: ['White Choc Pistachio', 'Chocolate', 'Vanilla'], outOfStock: true,outOfStockFlavours: ['White Choc Pistachio'], img: '/products/critical-whey.webp', desc: 'Premium whey protein blend with a serious flavour hit.' },
  { id: 'critical-mass', name: 'Critical Mass', cat: 'Protein', price: 28000, gbp: 50, size: '6kg', flavours: ['Chocolate'], img: '/products/critical-mass.webp', outOfStock: true, desc: 'High calorie mass gainer for hard gainers building size.' },
  { id: 'test-x', name: 'TEST X', unavailableCurrencies: ['GBP'], cat: 'Performance', price: 12000, gbp: 21, size: '120 capsules', flavours: [], img: '/products/test-x.webp', desc: 'Capsule support for strength and training drive.' },
  { id: 'creatine-hydration', name: 'Creatine + Hydration', cat: 'Performance', price: 10000, size: '30 servings', flavours: [''], img: '/products/creatine-hydration.webp', outOfStock: true, desc: 'Creatine with added hydration support for harder sessions.' },
  { id: 'creatine-50', name: 'Creatine', cat: 'Performance', price: 8000, gbp: 10, size: '50 servings', flavours: ['Strawberry & Raspberry', 'Icy Blue Razz', 'Apple & Cherry'], img: '/products/creatine-50.webp', desc: 'Classic creatine for power and repeat performance.' },
  { id: 'creatine-effervescent-tropical', unavailableCurrencies: ['LKR'], name: 'Creatine Monohydrate Effervescent Tablets', cat: 'Performance', price: 0, gbp: 4, size: '1 tube, 72 tablets', flavours: ['Tropical'], img: '/products/creatine-effervescent-tropical.png', desc: 'Refreshing effervescent creatine tablets with 3g of creatine per serving.' },
  { id: 'bodyfuel-creatine-gummies', name: 'BodyFuel™ Creatine Gummies', cat: 'Performance', price: 3500, size: '200g', flavours: ['Cola'], img: '/products/bodyfuel-creatine-gummies-cola.png', desc: 'Convenient creatine gummies delivering 3g of creatine monohydrate per serving.' },
  { id: 'abe-shaker-400ml', name: 'ABE Shaker', cat: 'Accessories', price: 1500, size: '400ml', flavours: [], img: '/products/abe-shaker-400ml.webp', desc: 'Compact Applied Nutrition shaker with a leak-proof design for smooth shakes.' },
  { id: 'abe-shaker-700ml', unavailableCurrencies: ['LKR'], name: 'ABE Shaker', cat: 'Accessories', price: 0, gbp: 4, size: '700ml', flavours: [], img: '/products/abe-shaker-700ml.webp', desc: '700ml Applied Nutrition shaker with a mesh grill and leak-proof lid.' },
  { id: 'an-stainless-steel-flask', name: 'AN Stainless Steel Flask', cat: 'Accessories', price: 1800, gbp: 6, size: '500ml', flavours: ['Blue', 'White'], img: '/products/an-flask-blue.png', optionLabel: 'Color', desc: '500ml Applied Nutrition stainless steel flask with Blue and White options.' },
  { id: 'amino-fuel', name: 'Amino Fuel', unavailableCurrencies: ['GBP'], cat: 'Performance', price: 10500, size: '30 servings', flavours: [], img: '/products/amino-fuel.webp', desc: 'Intra-workout amino acids to keep you fuelled.' },
  { id: 'abe', name: 'ABE Pre Workout', availableFlavoursByCurrency: { GBP: ['Candy Icy Blast'] }, cat: 'Performance', price: 10000, gbp:  19, size: '30 servings', flavours: ['Icy Blue', 'Cherry Cola', 'Twisted Citrus', 'Candy Icy Blast', 'Bubblegum Crush', 'Strawberry Mojito', 'White'], img: '/products/abe-icy-blue.webp', desc: 'Pre-workout for energy, focus and drive in five bold flavours.' },
  { id: 'unflavoured-500', name: 'Creatine Monohydrate unflavoured 100 servings', cat: 'Performance', price: 12500, gbp: 29.95, size: '500g, 100 servings', flavours: ['Unflavoured'], img: '/products/unflavoured-500.webp',desc: 'Pure, unflavoured, mixes into anything.' },
  { id: 'unflavoured-250', name: 'Creatine Monohydrate unflavoured', cat: 'Performance', price: 7500, gbp: 12, size: '250g, 50 servings', flavours: ['Unflavoured'], img: '/products/unflavoured-250.webp',desc: 'The smaller pack of our unflavoured powder.' },
  { id: 'shred-x', name: 'Shred X Fat Burner', unavailableCurrencies: ['GBP'], cat: 'Fat Burners', price: 9500, size: '90 capsules', flavours: [], img: '/products/shred-x.webp', desc: 'Thermogenic capsules to support your cut.' },
  { id: 'zma', name: 'Zinc, Magnesium & Vitamin B6 (ZMA)', cat: 'Wellness', price: 9000, gbp: 15, size: '90 capsules', flavours: [], img: '/products/zma.webp', desc: 'ZMA capsules with ashwagandha for sleep quality, stress and recovery.' },
  { id: 'ashwagandha-ksm-66', name: 'Ashwagandha KSM-66 Capsules', cat: 'Wellness', price: 7500, gbp: 15.95, size: '60 capsules, 30-day supply', flavours: [], img: '/products/ashwagandha-ksm-66.webp', desc: 'KSM-66 ashwagandha root extract with 300mg per capsule and 600mg per recommended daily intake.' },
  { id: 'shilajit', name: 'Shilajit', cat: 'Wellness', price: 7500, size: '90 capsules', flavours: [], img: '/products/shilajit.webp', desc: 'Traditional mineral-rich resin in easy capsules.' },
  { id: 'omega-3', name: 'Omega 3', cat: 'Wellness', price: 7000, gbp:11, size: '100 capsules', flavours: [], img: '/products/omega-3.webp', desc: 'Daily fish oil for heart, joints and recovery.' },
  { id: 'collagen', name: 'Collagen Peptide', cat: 'Wellness', price: 10000, gbp: 24.95, size: '300g', flavours: [], img: '/products/collagen.webp', desc: 'Collagen support for skin, joints and connective tissue.' }, 
  { id: 'multivitamin', name: 'Multivitamin Complex', cat: 'Wellness', price: 5500, gbp: 9.99, size: '90 capsules', flavours: [], img: '/products/multivitamin.png', desc: 'A convenient daily blend of vitamins and minerals for everyday wellness.' }, 
  { id: 'vitamin-d3-k2', name: 'Vitamin D3 & K2', cat: 'Wellness', price: 6500, gbp: 11.95, size: '60 capsules', flavours: [], img: '/products/vitamin-d3.png', desc: 'High-strength vitamin D3 and K2 support for bones, muscles and immunity.' }, 
  { id: 'vitamin-d3', name: 'Vitamin D3', cat: 'Wellness', price: 6500, gbp: 11.95, size: '90 capsules', flavours: [], img: '/products/vitamin-d3-only.png', desc: 'High-strength vitamin D3 support for immune, bone and muscle function.' }, 
  { id: 'beef-xp', name: 'Beef XP', cat: 'Protein', price: 28000, gbp: 24.95, size: '60 servings', flavours: ['Strawberry & Raspberry', 'Millions Blackcurrant', 'Citrus Twist'], img: '/products/beef-xp.png',outOfStock: false, outOfStockFlavours: ['Strawberry & Raspberry', 'Millions Blackcurrant'], desc: 'Beef-based protein powder for a convenient daily protein top-up.' }, 
  { id: 'l-carnitine-liquid-3000-green-tea', name: 'L-Carnitine Liquid 3000 with Green Tea', cat: 'Fat Burners', price: 10500, size: '32 servings', flavours: ['Blue Raspberry'], img: '/products/l-carnitine-liquid-3000-green-tea.webp', desc: 'Liquid L-Carnitine 3000 with green tea extract, vitamin C and a refreshing Blue Raspberry flavour.' },
]
// Richer copy shown in the product popup: desc (short pitch), about (longer paragraph),
// highlights (key benefits), use (how to take it), who (best suited for), tip (small extra note).
// Check exact serving sizes and macros against the label on the tub before editing numbers in.
const details = {
  'iso-xp': {
    desc: 'Ultra-filtered whey isolate for clean, fast-absorbing protein after training.',
    about: 'ISO XP is a whey protein isolate, filtered to be higher in protein and lighter in fat and carbs than a standard whey. It mixes smoothly and digests quickly, which makes it a go-to for post-workout recovery or a lean protein top-up any time of day.',
    highlights: ['Whey isolate: high protein, light on fat and carbs', 'Fast digesting for post-workout recovery', 'Mixes smooth with water or milk', 'Rich chocolate dessert flavour'],
    use: 'Mix one serving with water or milk after training, or whenever you need to hit your daily protein. Follow the serving size on the label.',
    who: 'Lifters cutting or keeping carbs low, and anyone wanting a cleaner protein.',
  },
  'essential-protein': {
    desc: 'Complete everyday protein with 22g per serving and a rich double chocolate flavour.',
    about: 'Essential Protein is an everyday protein powder with a complete amino acid profile, giving you 22g of protein and 117 calories per serving. A 1.6kg tub gives you 50 servings, so it is an easy, good-value way to hit your daily protein.',
    highlights: ['22g protein and 117 calories per serving', 'Complete amino acid profile', '50 servings per 1.6kg tub', 'Double chocolate flavour'],
    use: 'Mix one serving with water or milk once or twice a day, after training or between meals. Follow the serving size on the label.',
    who: 'Anyone building muscle or topping up daily protein without fuss.',
   
  },
  'critical-whey': {
    desc: 'Premium whey blend with a big protein hit and a flavour range that actually tastes good.',
    about: 'Critical Whey is a premium whey protein blend built for everyday muscle support. It is a great all-rounder: easy to mix, great in shakes, oats or smoothies, and available in several flavours so it never gets boring.',
    highlights: ['Premium whey protein blend', 'Three flavours to choose from', 'Easy mixing, great in shakes and recipes', 'Large 2kg tub for long-term value'],
    use: 'Mix one serving with water or milk once or twice a day, around training or between meals. Follow the serving size on the label.',
    who: 'Anyone building muscle or topping up daily protein without fuss.',
  },
  'critical-mass': {
    desc: 'High calorie mass gainer with 59g protein per serving, for building size.',
    about: 'Critical Mass is a high calorie gainer made for people who struggle to eat enough to grow. Each serving gives you 59g of protein and 902 calories, so one shake adds a big chunk of your daily intake. The 6kg bag gives you 25 servings.',
    highlights: ['59g protein and 902 calories per serving', 'High calorie gainer for building size', '6kg resealable bag, 25 servings', 'Rich chocolate flavour'],
    use: 'Mix with water or milk once or twice a day, between meals or after training. Follow the serving size on the label.',
    who: 'Hard gainers and anyone who needs extra calories to put on size.',
    tip: 'Check the label for the recommended serving, as a full serving is a large shake. You can split it across two smaller shakes.',
  },
  'test-x': {
    desc: 'Capsule formula designed to support strength, training drive and performance.',
    about: 'TEST X is a capsule supplement formulated for lifters who want extra support for training drive and strength. It is convenient, taste-free and easy to fit into a daily routine alongside a solid diet and training plan.',
    highlights: ['Convenient capsules, no mixing', '120 capsules per pack', 'Made for strength and training drive', 'Pairs well with creatine and protein'],
    use: 'Take as directed on the label with a meal and water. Do not exceed the recommended amount.',
    who: 'Experienced lifters looking to support their performance. Not for under 18s.',
    tip: 'Supplements work best alongside good sleep, food and consistent training.',
  },
  'creatine-hydration': {
    desc: 'Creatine paired with hydration support, for strength and harder sessions.',
    about: 'Creatine is one of the most researched supplements for strength and power. This version adds hydration support, so you get your creatine and help staying topped up through long, sweaty sessions in one scoop.',
    highlights: ['Creatine for strength and power output', 'Added hydration support', '30 servings per tub', 'Unflavoured style, mixes into anything'],
    use: 'Mix one serving with water daily, training day or rest day. Staying consistent matters more than timing.',
    who: 'Lifters and athletes training hard in warm conditions.',
    tip: 'Drink plenty of water through the day when taking creatine.',
  },
  'creatine-50': {
    desc: 'Classic creatine in three tasty flavours, for power and repeat performance.',
    about: 'Creatine is the most proven supplement for strength, power and repeat sprint performance. This flavoured powder takes the chalky taste out of it, so it is easy to take every single day, which is what makes it work.',
    highlights: ['Supports strength and power output', '50 servings per tub', 'Three flavours: Strawberry & Raspberry, Icy Blue Razz, Apple & Cherry', 'Daily use, no loading phase needed'],
    use: 'Mix one serving with water once a day, every day. Taking it with a meal or your post-workout shake works well.',
    who: 'Beginners and experienced lifters alike. It is the best first supplement after protein.',
    tip: 'Consistency beats timing. Take it daily, even on rest days.',
  },
  'creatine-effervescent-tropical': {
    desc: 'Refreshing effervescent creatine tablets with 3g of creatine per serving.',
    about: 'A convenient Tropical-flavoured creatine format that dissolves in water without a scoop or shaker. Each serving uses two effervescent tablets to provide 3g of creatine monohydrate.',
    highlights: ['3g creatine monohydrate per serving', 'Two tablets per serving', '72 tablets per tube', 'Tropical flavour', 'Vegan-friendly tablet format'],
    use: 'Dissolve two tablets in water and drink once daily. Follow the serving guidance on the label.',
    who: 'Anyone wanting a convenient, refreshing way to take creatine daily.',
    tip: 'Check the label before use and do not exceed the recommended serving.',
  },
  'bodyfuel-creatine-gummies': {
    desc: 'Tasty creatine gummies delivering 3g of creatine monohydrate per serving.',
    about: 'BodyFuel™ Creatine Gummies offer a convenient alternative to powders and capsules. Each daily serving provides 3g of creatine monohydrate in an easy-to-take gummy format, with Berry Blast and Cola flavours available.',
    highlights: ['3g creatine monohydrate per serving', 'Four gummies per daily serving', 'Berry Blast and Cola flavours', 'Convenient vegan-friendly gummy format'],
    use: 'Consume four gummies once daily. Do not exceed the suggested use on the label.',
    who: 'Anyone who wants a simple, portable way to take creatine consistently.',
    tip: 'Keep the gummies in a cool, dry place and use them alongside a varied, balanced diet.',
  },
  'abe-shaker-400ml': {
    desc: 'Compact 400ml shaker for smooth protein and supplement drinks.',
    about: 'The ABE 400ml shaker is a lightweight gym-bag essential for mixing protein shakes and other water-based supplements. It includes a mesh grill insert, screw-on top, clip cap and leak-proof design.',
    highlights: ['400ml capacity', 'Mesh grill insert for smooth mixing', 'Leak-proof screw-on top', 'Dishwasher safe'],
    use: 'Add your liquid and supplement, secure the lid and shake until smooth. Do not use with hot or warm fluids.',
    who: 'Anyone who wants a compact shaker for training or travel.',
  },
  'abe-shaker-700ml': {
    desc: '700ml Applied Nutrition shaker with a mesh grill and leak-proof lid.',
    about: 'The 700ml ABE shaker is designed for smooth protein shakes and other water-based supplements. It has a mesh grill insert, screw-on top, clip cap, leak-proof lid and measurement markings up to 700ml.',
    highlights: ['700ml capacity', 'Mesh grill insert for smooth mixing', 'Leak-proof screw-on lid', 'Measurement markings from 100ml to 700ml', 'Dishwasher safe'],
    use: 'Add a cold or room-temperature drink and supplement, secure the lid and shake until smooth. Do not use with hot or warm fluids.',
    who: 'Anyone who wants a larger shaker for protein drinks, pre-workout or other water-based supplements.',
  },
  'an-stainless-steel-flask': {
    desc: '500ml Applied Nutrition stainless steel flask in Blue or White.',
    about: 'The AN Stainless Steel Flask is a reusable 500ml bottle made for keeping drinks close during training, travel and everyday use. Choose the Blue or White finish, each with a secure lid and Applied Nutrition branding.',
    highlights: ['500ml capacity', 'Blue and White color options', 'Stainless steel construction', 'Secure, leak-resistant lid'],
    use: 'Fill with a cold or room-temperature drink, secure the lid and carry upright. Do not use with boiling liquids.',
    who: 'Anyone who wants a durable reusable flask for the gym, work or travel.',
  },
  'amino-fuel': {
    desc: 'Flavoured amino acid drink to keep you fuelled through training.',
    about: 'Amino Fuel is a flavoured amino acid mix designed to be sipped during your workout. It is a light, refreshing way to support training and recovery, especially when you train fasted or for longer sessions.',
    highlights: ['Amino acids to sip during training', 'Refreshing flavoured drink', '30 servings per tub', 'Great for fasted or long sessions'],
    use: 'Mix one serving with water and sip before or during your workout. Follow the serving size on the label.',
    who: 'Anyone training fasted, doing long sessions or wanting a tasty gym drink.',
  },
  abe: {
    desc: 'Pre-workout for energy, focus and drive, in five bold flavours.',
    about: 'ABE is a pre-workout powder made to get you switched on before you train. Mix it up 20 to 30 minutes before your session for a boost in energy and focus, in a choice of flavours that are easy to drink and easy to stick with.',
    highlights: ['Pre-workout for energy, focus and training drive', 'Five flavours: Icy Blue, Cherry Cola, Twisted Citrus, Candy Icy Blast, Bubblegum Crush', 'Mixes easily with water', 'Ideal before heavy or high-intensity sessions'],
    use: 'Mix one serving with water 20 to 30 minutes before training. Follow the serving size on the label and do not exceed the recommended amount.',
    who: 'Experienced lifters and athletes who want a boost before training. Not for under 18s.',
    tip: 'Contains stimulants, so check the label for caffeine content and avoid taking it late in the evening.',
  },
  'unflavoured-500': {
    desc: 'Pure unflavoured creatine monohydrate in a big 100-serving tub.',
    about: 'Plain creatine monohydrate with nothing added. It dissolves into water, juice, shakes or even your coffee without changing the taste. The 500g tub gives you 100 servings, the best value way to stay consistent.',
    highlights: ['Pure creatine monohydrate', '500g tub, 100 servings', 'No flavour, mixes into anything', 'Best value for long-term use'],
    use: 'Mix one serving (around 3 to 5g, see label) into water, juice or a shake once a day, every day.',
    who: 'Anyone who wants simple, no-nonsense creatine at the best price per serving.',
    tip: 'Stir well and drink it straight away for the best mix.',
  },
  'unflavoured-250': {
    desc: 'Pure unflavoured creatine monohydrate in a smaller 50-serving tub.',
    about: 'The same pure creatine monohydrate in a smaller 250g tub. Ideal if you are trying creatine for the first time or want a pack that is easy to travel with.',
    highlights: ['Pure creatine monohydrate', '250g tub, 50 servings', 'No flavour, mixes into anything', 'A great starter size'],
    use: 'Mix one serving (around 3 to 5g, see label) into water, juice or a shake once a day, every day.',
    who: 'First-time creatine users and anyone who prefers a compact tub.',
    tip: 'Want better value? Our 500g tub gives you double the servings.',
  },
  'shred-x': {
    desc: 'Thermogenic capsules to support your cutting phase and daily energy.',
    about: 'Shred X is a thermogenic fat burner in capsule form, made to support your cut alongside a calorie-controlled diet and regular training. It is designed to help with energy and focus while you are in a deficit.',
    highlights: ['Thermogenic formula for your cutting phase', '90 capsules per pack', 'Supports energy and focus in a deficit', 'Easy capsules, no mixing'],
    use: 'Take as directed on the label with water, earlier in the day. Do not exceed the recommended amount.',
    who: 'Adults on a structured diet and training plan. Not for under 18s.',
    tip: 'Check the label for stimulant content and avoid taking it late in the evening. Not a substitute for diet and training.',
  },
  zma: {
    desc: 'ZMA capsules with added ashwagandha, for better sleep, lower stress and faster recovery.',
    about: 'Zinc, Magnesium & Vitamin B6 is the classic ZMA combination, made for people who train hard and want to recover well. This advanced formula adds ashwagandha (KSM-66) and Astragin, and is designed to improve sleep quality, relieve stress and anxiety and support recovery. It comes in easy, vegan-friendly capsules.',
    highlights: ['Zinc, magnesium and vitamin B6 (ZMA)', 'Added ashwagandha (KSM-66) and Astragin', 'Improves sleep quality and supports recovery', '90 capsules, 30 servings, vegan friendly'],
    use: 'Take as directed on the label, usually in the evening before bed with water. Do not exceed the recommended amount.',
    who: 'Hard-training lifters and athletes, and anyone wanting better sleep and recovery.',
    tip: 'If you are pregnant, on medication or have a medical condition, check with your doctor first.',
  },
  'ashwagandha-ksm-66': {
    desc: 'KSM-66 ashwagandha root extract with 300mg per capsule and 600mg per recommended daily intake.',
    about: 'Applied Nutrition Ashwagandha KSM-66 capsules contain an extract made from the root of Withania somnifera in a plant-based capsule shell. Each capsule contains 300mg of KSM-66 ashwagandha root extract. The recommended daily intake is one capsule twice a day, preferably with food, providing 600mg in total. Each bottle contains 60 vegetarian capsules, enough for 30 days at the recommended intake.',
    highlights: ['300mg KSM-66 ashwagandha root extract per capsule', '600mg per recommended daily intake', '60 vegetarian capsules, 30-day supply', 'Plant-based capsule shell'],
    use: 'Take one capsule twice a day, preferably with food. Do not exceed the recommended daily intake.',
    who: 'Adults looking for a convenient daily ashwagandha supplement.',
    tip: 'Food supplement. If you are pregnant, on medication or have a medical condition, check with your doctor before use.',
  },
  shilajit: {
    desc: 'Traditional mineral-rich resin, in easy-to-take capsules.',
    about: 'Shilajit is a traditional mineral-rich resin, long used in wellness routines. These capsules make it simple to take, with none of the sticky handling or strong taste of the raw resin.',
    highlights: ['Traditional mineral-rich resin', 'Easy capsules, no sticky resin', '90 capsules per pack', 'Fits easily into a daily wellness routine'],
    use: 'Take as directed on the label with water and food. Do not exceed the recommended amount.',
    who: 'Adults looking for a simple daily wellness supplement.',
    tip: 'If you are pregnant, on medication or have a medical condition, check with your doctor first.',
  },
  'omega-3': {
    desc: 'Daily fish oil softgels to support heart, joints and recovery.',
    about: 'Omega 3 fish oil is a daily staple for general health, supporting your heart, joints and recovery. These softgels are an easy way to cover the omega 3 many of us miss in our diet, especially if we do not eat much oily fish.',
    highlights: ['Fish oil omega 3 softgels', '100 softgels per pack', 'Supports heart and joint health', 'Easy daily habit'],
    use: 'Take as directed on the label with a meal and water, for better absorption.',
    who: 'Anyone who rarely eats oily fish, and active people looking after their joints.',
  },
  collagen: {
    desc: 'Collagen peptides to support skin, joints and connective tissue.',
    about: 'Collagen is a key protein in your skin, joints, tendons and ligaments. These peptides are broken down so they dissolve easily, making them simple to stir into a drink as part of a daily routine for skin, joint and connective tissue support.',
    highlights: ['Collagen peptides that dissolve easily', 'Supports skin, joints and connective tissue', 'Unflavoured, mixes into drinks and food', 'Easy daily habit'],
    use: 'Stir one serving into water, coffee, a smoothie or a shake once a day. Follow the serving size on the label.',
    who: 'Active people looking after their joints and anyone focused on skin health.',
    tip: 'Results come from steady daily use over weeks, not days.',
  },
  multivitamin: {
    desc: 'A convenient daily blend of vitamins and minerals for everyday wellness.',
    about: 'Multivitamin Complex combines a broad range of essential vitamins and minerals in easy-to-take capsules. It is a simple way to support a balanced diet and keep your daily wellness routine consistent.',
    highlights: ['Broad vitamin and mineral blend', '90 capsules per pack', 'Convenient daily capsules', 'Designed to complement a balanced diet'],
    use: 'Take as directed on the label with water and a meal. Do not exceed the recommended amount.',
    who: 'Adults looking for simple daily nutritional support.',
    tip: 'A multivitamin complements a varied diet; it is not a replacement for one.',
  },
  'vitamin-d3-k2': {
    desc: 'High-strength vitamin D3 and K2 support for bones, muscles and immunity.',
    about: 'Vitamin D3 & K2 combines two complementary nutrients in one vegetarian capsule. Each serving provides high-strength vitamin D3 alongside vitamin K2 to support normal immune function, bones, muscles and calcium metabolism.',
    highlights: ['Vitamin D3 and vitamin K2 in one formula', '100µg (4000 IU) vitamin D3 per serving', 'Supports normal immune and bone function', '60 capsules, 60 servings'],
    use: 'Take one serving daily with food. Do not exceed the recommended amount.',
    who: 'Adults wanting convenient daily vitamin D3 and K2 support.',
    tip: 'If you take anticoagulants, are pregnant or have a medical condition, check with your doctor before using vitamin K2 supplements.',
  },
  'vitamin-d3': {
    desc: 'High-strength vitamin D3 support for immune, bone and muscle function.',
    about: 'Vitamin D3 Capsules provide a convenient daily source of vitamin D3 in vegetarian capsules. The formula is designed to support normal immune system function and the maintenance of normal bones and muscles.',
    highlights: ['Vitamin D3 in a convenient capsule', 'Supports normal immune function', 'Supports normal bone and muscle function', '90 capsules, 90 servings'],
    use: 'Take one capsule daily with food. Do not exceed the recommended amount.',
    who: 'Adults wanting a simple daily vitamin D3 supplement.',
    tip: 'This product is vegetarian and Halal certified. Supplements should complement a varied, balanced diet.',
  },
  'beef-xp': {
    desc: 'Beef-based protein powder for a convenient daily protein top-up.',
    about: 'Beef XP is a flavoured beef-based protein powder for anyone who wants another option beyond traditional dairy protein. It mixes into a refreshing strawberry and raspberry shake and fits easily into a daily muscle-building or recovery routine.',
    highlights: ['Beef-based protein powder', '60 servings per tub', 'Strawberry & Raspberry flavour', 'Convenient option for post-workout or between meals'],
    use: 'Mix one serving with water or milk after training, between meals or whenever you need extra protein. Follow the serving size on the label.',
    who: 'Anyone looking for a non-dairy alternative to whey protein or an extra daily protein source.',
    tip: 'Check the label for the protein amount and serving size, and use it alongside a balanced diet.',
  },
  'l-carnitine-liquid-3000-green-tea': {
    desc: 'Liquid L-Carnitine 3000 with green tea extract, vitamin C and Blue Raspberry flavour.',
    about: 'Applied Nutrition Liquid L-Carnitine 3000 combines 3000mg of L-Carnitine with green tea extract and added vitamin C in a convenient liquid format. The bottle provides 32 servings and has a Blue Raspberry flavour.',
    highlights: ['3000mg L-Carnitine per serving', 'Added green tea extract', 'Added vitamin C', '32 servings per bottle', 'Blue Raspberry flavour'],
    use: 'Take one serving as directed on the label. Do not exceed the recommended serving.',
    who: 'Adults looking for a convenient liquid L-Carnitine supplement to fit into an active lifestyle.',
    tip: 'Use alongside a varied, balanced diet and an active lifestyle. Check the label for the full ingredient list before use.',
  },
}
// Per-flavour photos, e.g. abe: { 'Icy Blue': '/products/abe-icy-blue.webp' }. Flavours not listed use the main img.
const flavourImages = {
  'critical-whey': {
    'White Choc Pistachio': '/products/critical-whey-white-choc-pistachio.webp',
    Chocolate: '/products/critical-whey.webp',
    Vanilla: '/products/critical-whey-vanilla-ice-cream.webp',
  },
  'iso-xp': {
    'Chocolate Dessert': '/products/iso-xp.webp',
    'Vanilla': '/products/iso-xp-vanila.png',
  },
  'creatine-50': {
    'Strawberry & Raspberry': '/products/creatine-50-strawberry.webp',
    'Icy Blue Razz': '/products/creatine-50-icy-blue-razz.webp',
    'Apple & Cherry': '/products/creatine-50.webp',
  },
  abe: {
    'Icy Blue': '/products/abe-icy-blue.webp',
    'Cherry Cola': '/products/abe-cherry-cola.webp',
    'Twisted Citrus': '/products/abe-twisted-citrus.webp',
    'Candy Icy Blast': '/products/abe-candy-icy-blast.webp',
    'Bubblegum Crush': '/products/abe-bubblegum-crush.webp',
    'Strawberry Mojito': '/products/abe-stawberry-mojito.png',
    'White': '/products/abe-white.png',
  },
  'an-stainless-steel-flask': {
    Blue: '/products/an-flask-blue.png',
    White: '/products/an-flask-white.png',
  },
  'beef-xp': {
    'Strawberry & Raspberry': '/products/beef-xp.png',
    'Millions Blackcurrant': '/products/beef-xp-millions-blackcurrant.png',
    'Citrus Twist': '/products/beef-xp-citrus-twist.png',
  },
}
export function isUnavailableInCurrency(product, currencyCode) {
  return Boolean(product.unavailableCurrencies?.includes(currencyCode))
}

export function isFlavourUnavailableInCurrency(product, flavour, currencyCode) {
  const available = product.availableFlavoursByCurrency?.[currencyCode]
  return Boolean(available && !available.includes(flavour))
}

export function isFlavourOutOfStock(product, flavour, currencyCode) {
  return Boolean(product.outOfStock || product.outOfStockFlavours?.includes(flavour) || isFlavourUnavailableInCurrency(product, flavour, currencyCode))
}

export const products = base.map((p) => ({ ...p, ...details[p.id], flavourImg: flavourImages[p.id] }))
export const rs =(n) => 'Rs ' + n.toLocaleString('en-LK')
