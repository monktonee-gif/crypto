export const products = [
  { id: 'p1', brand_name: 'Rose Atelier', product_name: 'Silk Veil Primer', category: 'Primer', image_url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80' },
  { id: 'p2', brand_name: 'Lumière', product_name: 'Cloud Skin Foundation', category: 'Foundation', image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80' },
  { id: 'p3', brand_name: 'Velvet Hour', product_name: 'Petal Cream Blush', category: 'Blush', image_url: 'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80' },
  { id: 'p4', brand_name: 'Gilded', product_name: 'Champagne Glow Balm', category: 'Highlighter', image_url: 'https://images.unsplash.com/photo-1583241800698-9a27e8b0f69e?auto=format&fit=crop&w=600&q=80' },
  { id: 'p5', brand_name: 'Muse', product_name: 'Satin Rose Lipstick', category: 'Lipstick', image_url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80' }
];

export const profiles = [
  { id: 'u1', username: 'celineglow', bio: 'Soft glam obsessive and SPF loyalist.', avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80', skin_type: 'Oily', skin_undertone: 'Cool' },
  { id: 'u2', username: 'mauverituals', bio: 'Everyday luxury for sensitive skin.', avatar_url: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80', skin_type: 'Sensitive', skin_undertone: 'Neutral' },
  { id: 'u3', username: 'goldenbase', bio: 'Warm undertone complexion notes.', avatar_url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80', skin_type: 'Dry', skin_undertone: 'Warm' }
];

export const posts = [
  { id: 'look1', user_id: 'u1', title: 'Pearl Soft Glam', description: 'A luminous evening look with blurred skin and a rose satin lip.', media_url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80' },
  { id: 'look2', user_id: 'u2', title: 'Cloud Blush Morning', description: 'Minimal, breathable makeup with cream textures for calm skin.', media_url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80' },
  { id: 'look3', user_id: 'u3', title: 'Golden Hour Base', description: 'Warm glowing base, diffused eyes, and polished nude lips.', media_url: 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80' }
];

export const routineSteps = [
  { post_id: 'look1', step_number: 1, title: 'Prep', step_instruction: 'Massage primer through the T-zone and let it set until softly tacky.', product_id: 'p1' },
  { post_id: 'look1', step_number: 2, title: 'Base', step_instruction: 'Press foundation outward with a damp sponge for a featherlight veil.', product_id: 'p2' },
  { post_id: 'look1', step_number: 3, title: 'Finish', step_instruction: 'Tap lipstick on the center of lips and blur the edges with a fingertip.', product_id: 'p5' },
  { post_id: 'look2', step_number: 1, title: 'Calm canvas', step_instruction: 'Use thin primer only where makeup tends to lift.', product_id: 'p1' },
  { post_id: 'look2', step_number: 2, title: 'Bloom', step_instruction: 'Smile gently and blend cream blush high on the cheeks.', product_id: 'p3' },
  { post_id: 'look3', step_number: 1, title: 'Glow', step_instruction: 'Warm highlighter between fingers and glaze cheekbones before foundation.', product_id: 'p4' },
  { post_id: 'look3', step_number: 2, title: 'Base', step_instruction: 'Sheer foundation around the perimeter to keep dimension.', product_id: 'p2' }
];
