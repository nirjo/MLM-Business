// Seed script for AuraPure MLM E-Commerce
// Run: npx ts-node --compiler-options '{"module":"commonjs"}' seed.ts
// Or use via Supabase SQL Editor by copying the INSERT statements

const sampleProducts = [
  { name: "Radiance Vitamin C Serum", category: "Serum", base_price: 10.00, description: "A potent brightening serum with 20% Vitamin C and hyaluronic acid for luminous, even-toned skin.", image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=987&auto=format&fit=crop" },
  { name: "Hydrating Rose Water Toner", category: "Toner", base_price: 8.00, description: "A gentle, alcohol-free toner made from steam-distilled organic roses to balance and hydrate.", image_url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=987&auto=format&fit=crop" },
  { name: "Night Repair Cream", category: "Cream", base_price: 15.00, description: "Rich overnight cream with retinol and shea butter that works while you sleep to renew skin.", image_url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1053&auto=format&fit=crop" },
  { name: "Gentle Matcha Cleanser", category: "Cleanser", base_price: 9.00, description: "A creamy, antioxidant-rich cleanser with Japanese matcha to detoxify and purify without stripping.", image_url: "https://images.unsplash.com/photo-1556228720-192b3c2b8ba3?q=80&w=987&auto=format&fit=crop" },
  { name: "Purifying Clay Mask", category: "Mask", base_price: 12.00, description: "A deep-cleansing kaolin clay mask with tea tree oil to draw out impurities and minimize pores.", image_url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1170&auto=format&fit=crop" },
  { name: "Nourishing Facial Oil", category: "Oil", base_price: 18.00, description: "A luxurious blend of rosehip, jojoba, and argan oils to deeply moisturize and restore radiance.", image_url: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=986&auto=format&fit=crop" },
  { name: "SPF 50 Mineral Sunscreen", category: "Sunscreen", base_price: 14.00, description: "Broad-spectrum mineral sunscreen with zinc oxide. Lightweight, non-greasy, reef-safe formula.", image_url: "https://images.unsplash.com/photo-1532947974-2e3e81371a38?q=80&w=1170&auto=format&fit=crop" },
  { name: "Aloe Vera Gel Moisturizer", category: "Cream", base_price: 7.00, description: "A cooling, lightweight gel moisturizer with 95% pure aloe vera for sensitive and irritated skin.", image_url: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1185&auto=format&fit=crop" },
  { name: "Charcoal Detox Scrub", category: "Cleanser", base_price: 11.00, description: "An exfoliating scrub with activated charcoal and walnut shell to buff away dead skin and toxins.", image_url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=987&auto=format&fit=crop" },
  { name: "Turmeric Brightening Mask", category: "Mask", base_price: 10.00, description: "An Ayurvedic-inspired face mask with turmeric and sandalwood for a natural glow.", image_url: "https://images.unsplash.com/photo-1567721913486-6585f069b332?q=80&w=988&auto=format&fit=crop" },
  { name: "Hyaluronic Acid Serum", category: "Serum", base_price: 13.00, description: "A deeply hydrating serum with triple-weight hyaluronic acid for plump, dewy skin.", image_url: "https://images.unsplash.com/photo-1570194065650-d99fb4a38691?q=80&w=1035&auto=format&fit=crop" },
  { name: "Lavender Sleep Cream", category: "Cream", base_price: 16.00, description: "A calming night cream infused with lavender essential oil and ceramides for deep overnight repair.", image_url: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=1035&auto=format&fit=crop" },
  { name: "Tea Tree Spot Treatment", category: "Serum", base_price: 6.00, description: "A fast-acting blemish treatment with concentrated tea tree oil and salicylic acid.", image_url: "https://images.unsplash.com/photo-1556228841-a3c527ebefe5?q=80&w=987&auto=format&fit=crop" },
  { name: "Cucumber Eye Cream", category: "Cream", base_price: 12.00, description: "A cooling, depuffing eye cream with cucumber extract and caffeine for dark circles.", image_url: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=987&auto=format&fit=crop" },
  { name: "Coconut Lip Balm Set", category: "Lip Care", base_price: 5.00, description: "A set of 3 organic coconut oil lip balms in vanilla, strawberry, and mint flavors.", image_url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1015&auto=format&fit=crop" },
  { name: "Saffron Glow Serum", category: "Serum", base_price: 20.00, description: "A premium serum with pure Kashmiri saffron extract for a luxurious golden glow.", image_url: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=987&auto=format&fit=crop" },
  { name: "Shea Butter Body Lotion", category: "Body", base_price: 11.00, description: "A rich, all-over body lotion with raw shea butter and vitamin E for silky smooth skin.", image_url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=987&auto=format&fit=crop" },
  { name: "Papaya Enzyme Peel", category: "Mask", base_price: 13.00, description: "A gentle enzymatic peel with papaya and pineapple extracts for chemical-free exfoliation.", image_url: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1035&auto=format&fit=crop" },
  { name: "Micellar Cleansing Water", category: "Cleanser", base_price: 8.00, description: "A no-rinse micellar water that gently lifts makeup, dirt, and oil without drying.", image_url: "https://images.unsplash.com/photo-1631390124269-e11e75764e72?q=80&w=987&auto=format&fit=crop" },
  { name: "Jade Roller & Gua Sha Set", category: "Tools", base_price: 15.00, description: "A premium jade roller and gua sha set for lymphatic drainage and facial sculpting.", image_url: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=987&auto=format&fit=crop" },
];

// SQL seed script for Supabase
function generateSQL() {
  console.log("-- AuraPure MLM Seed Script");
  console.log("-- Run this in the Supabase SQL Editor after running schema.sql\n");
  
  console.log("-- NOTE: Replace 'MANUFACTURER_USER_ID' with the actual UUID of the manufacturer user.\n");

  // Create sample users via auth (must be done through Supabase Dashboard or Auth API)
  console.log("-- Step 1: Create users via Supabase Auth Dashboard or API:");
  console.log("-- manufacturer@aurapure.com (role: MANUFACTURER)");
  console.log("-- stockholder1@aurapure.com (role: STOCKHOLDER, upline: manufacturer)");
  console.log("-- stockholder2@aurapure.com (role: STOCKHOLDER, upline: manufacturer)");
  console.log("-- distributor1@aurapure.com (role: DISTRIBUTOR, upline: stockholder1)");
  console.log("-- distributor2@aurapure.com (role: DISTRIBUTOR, upline: stockholder1)");
  console.log("-- distributor3@aurapure.com (role: DISTRIBUTOR, upline: stockholder2)");
  console.log("-- customer1@gmail.com (role: CUSTOMER, upline: distributor1)");
  console.log("-- customer2@gmail.com (role: CUSTOMER, upline: distributor2)");
  console.log("-- admin@aurapure.com (role: ADMIN)\n");

  console.log("-- Step 2: After users are created, update their roles and uplines:");
  console.log(`
-- Update roles (replace UUIDs with actual user IDs)
-- UPDATE public.profiles SET role = 'MANUFACTURER' WHERE email = 'manufacturer@aurapure.com';
-- UPDATE public.profiles SET role = 'ADMIN' WHERE email = 'admin@aurapure.com';
-- UPDATE public.profiles SET role = 'STOCKHOLDER', upline_id = (SELECT id FROM profiles WHERE email = 'manufacturer@aurapure.com') WHERE email = 'stockholder1@aurapure.com';
-- UPDATE public.profiles SET role = 'STOCKHOLDER', upline_id = (SELECT id FROM profiles WHERE email = 'manufacturer@aurapure.com') WHERE email = 'stockholder2@aurapure.com';
-- UPDATE public.profiles SET role = 'DISTRIBUTOR', upline_id = (SELECT id FROM profiles WHERE email = 'stockholder1@aurapure.com') WHERE email = 'distributor1@aurapure.com';
-- UPDATE public.profiles SET role = 'DISTRIBUTOR', upline_id = (SELECT id FROM profiles WHERE email = 'stockholder1@aurapure.com') WHERE email = 'distributor2@aurapure.com';
-- UPDATE public.profiles SET role = 'DISTRIBUTOR', upline_id = (SELECT id FROM profiles WHERE email = 'stockholder2@aurapure.com') WHERE email = 'distributor3@aurapure.com';
-- UPDATE public.profiles SET upline_id = (SELECT id FROM profiles WHERE email = 'distributor1@aurapure.com') WHERE email = 'customer1@gmail.com';
-- UPDATE public.profiles SET upline_id = (SELECT id FROM profiles WHERE email = 'distributor2@aurapure.com') WHERE email = 'customer2@gmail.com';
`);

  console.log("-- Step 3: Insert sample products");
  console.log("-- (manufacturer_id should be the UUID of manufacturer@aurapure.com)\n");

  sampleProducts.forEach((p) => {
    console.log(`INSERT INTO public.products (manufacturer_id, name, description, image_url, category, base_price)
VALUES (
  (SELECT id FROM profiles WHERE email = 'manufacturer@aurapure.com'),
  '${p.name.replace(/'/g, "''")}',
  '${p.description.replace(/'/g, "''")}',
  '${p.image_url}',
  '${p.category}',
  ${p.base_price}
);`);
  });

  console.log("\n-- Step 4: Create the increment_wallet function for commission crediting");
  console.log(`
CREATE OR REPLACE FUNCTION increment_wallet(user_id UUID, amount NUMERIC)
RETURNS void AS $$
BEGIN
  UPDATE profiles SET wallet_balance = wallet_balance + amount WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
`);

  console.log("-- Done! Your AuraPure MLM database is seeded.");
}

generateSQL();

export { sampleProducts };
