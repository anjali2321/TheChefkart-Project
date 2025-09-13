const dishes = [
    {
    id: 1,
    name: 'Tandoori Chicken',
    description:
      'Juicy chicken marinated in yogurt and aromatic spices, roasted in a traditional tandoor oven until perfectly charred.',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Chicken', quantity: '1 kg' },
      { name: 'Yogurt', quantity: '1 cup' },
      { name: 'Ginger-Garlic Paste', quantity: '2 tbsp' },
      { name: 'Red Chili Powder', quantity: '1 tbsp' },
      { name: 'Turmeric', quantity: '1/2 tsp' },
      { name: 'Garam Masala', quantity: '1 tsp' },
      { name: 'Lemon Juice', quantity: '2 tbsp' },
    ],
  },
  {
    id: 2,
    name: 'Dal Makhani',
    description:
      'Rich and creamy black lentils slow-cooked with butter, cream, and aromatic spices for hours until perfectly tender.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Black Lentils', quantity: '1 cup' },
      { name: 'Red Kidney Beans', quantity: '1/4 cup' },
      { name: 'Butter', quantity: '4 tbsp' },
      { name: 'Heavy Cream', quantity: '1/2 cup' },
      { name: 'Tomato Puree', quantity: '1 cup' },
      { name: 'Onion', quantity: '1 large' },
      { name: 'Ginger-Garlic Paste', quantity: '1 tbsp' },
    ],
  },
  {
    id: 3,
    name: 'Butter Chicken',
    description:
      'Tender chicken pieces simmered in a rich, creamy tomato-based sauce with aromatic spices and butter.',
    image:
      'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Chicken', quantity: '750g' },
      { name: 'Tomatoes', quantity: '4 large' },
      { name: 'Heavy Cream', quantity: '1/2 cup' },
      { name: 'Butter', quantity: '3 tbsp' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Cashews', quantity: '1/4 cup' },
      { name: 'Garam Masala', quantity: '1 tsp' },
    ],
  },
  {
    id: 4,
    name: 'Paneer Tikka',
    description:
      'Marinated cottage cheese cubes grilled with bell peppers and onions in a tandoor until golden and smoky.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80',
    mealType: 'STARTER',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Paneer', quantity: '250g' },
      { name: 'Bell Peppers', quantity: '2 medium' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Yogurt', quantity: '1/2 cup' },
      { name: 'Tandoori Masala', quantity: '2 tbsp' },
      { name: 'Lemon Juice', quantity: '1 tbsp' },
    ],
  },
  {
    id: 5,
    name: 'Mutton Biryani',
    description:
      'Fragrant basmati rice layered with marinated meat or vegetables, cooked with saffron and aromatic spices.',
    image:
      'https://images.unsplash.com/photo-1691171047312-d809eccef46d?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'Hyderabadi',
    ingredients: [
      { name: 'Basmati Rice', quantity: '2 cups' },
      { name: 'Mutton', quantity: '500g' },
      { name: 'Saffron', quantity: '1 pinch' },
      { name: 'Fried Onions', quantity: '1 cup' },
      { name: 'Yogurt', quantity: '1/2 cup' },
      { name: 'Biryani Masala', quantity: '2 tbsp' },
    ],
  },
  {
    id: 6,
    name: 'Masala Dosa',
    description:
      'Crispy fermented crepe made from rice and lentils, filled with spiced potato curry and served with coconut chutney.',
    image:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Rice', quantity: '2 cups' },
      { name: 'Black Lentils', quantity: '1/2 cup' },
      { name: 'Potatoes', quantity: '4 medium' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Mustard Seeds', quantity: '1 tsp' },
      { name: 'Curry Leaves', quantity: '10-12' },
    ],
  },
  {
    id: 7,
    name: 'Samosa',
    description:
      'Crispy triangular pastry filled with spiced potatoes, peas, and herbs, deep-fried to golden perfection.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
    mealType: 'STARTER',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'All Purpose Flour', quantity: '2 cups' },
      { name: 'Potatoes', quantity: '4 medium' },
      { name: 'Green Peas', quantity: '1/2 cup' },
      { name: 'Cumin Seeds', quantity: '1 tsp' },
      { name: 'Coriander Seeds', quantity: '1 tsp' },
      { name: 'Green Chilies', quantity: '2-3' },
    ],
  },
  {
    id: 8,
    name: 'Palak Paneer',
    description:
      'Fresh cottage cheese cubes cooked in a creamy spinach gravy with aromatic spices and herbs.',
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Fresh Spinach', quantity: '500g' },
      { name: 'Paneer', quantity: '200g' },
      { name: 'Onions', quantity: '1 medium' },
      { name: 'Tomatoes', quantity: '2 medium' },
      { name: 'Ginger-Garlic Paste', quantity: '1 tbsp' },
      { name: 'Heavy Cream', quantity: '1/4 cup' },
    ],
  },
  {
    id: 9,
    name: 'Chole Bhature',
    description:
      'Spicy chickpea curry served with fluffy, deep-fried bread, a popular North Indian combination.',
    image:
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Chickpeas', quantity: '2 cups' },
      { name: 'All Purpose Flour', quantity: '2 cups' },
      { name: 'Yogurt', quantity: '1/2 cup' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Tomatoes', quantity: '3 medium' },
      { name: 'Chole Masala', quantity: '2 tbsp' },
    ],
  },
  {
    id: 10,
    name: 'Rogan Josh',
    description:
      'Aromatic lamb curry cooked in a rich gravy of yogurt, garlic, ginger, and aromatic spices from Kashmir.',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'Kashmiri',
    ingredients: [
      { name: 'Lamb', quantity: '750g' },
      { name: 'Yogurt', quantity: '1 cup' },
      { name: 'Onions', quantity: '3 medium' },
      { name: 'Kashmiri Red Chili', quantity: '2 tbsp' },
      { name: 'Fennel Powder', quantity: '1 tsp' },
      { name: 'Ginger-Garlic Paste', quantity: '2 tbsp' },
    ],
  },
  {
    id: 11,
    name: 'Fish Curry',
    description:
      'Fresh fish cooked in coconut milk with curry leaves, mustard seeds, and South Indian spices.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Fish Fillets', quantity: '500g' },
      { name: 'Coconut Milk', quantity: '1 cup' },
      { name: 'Curry Leaves', quantity: '15-20' },
      { name: 'Tamarind', quantity: '1 tbsp' },
      { name: 'Mustard Seeds', quantity: '1 tsp' },
      { name: 'Red Chilies', quantity: '4-5' },
    ],
  },
  {
    id: 12,
    name: 'Aloo Gobi',
    description:
      'Dry curry made with potatoes and cauliflower, seasoned with turmeric, cumin, and coriander.',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Potatoes', quantity: '3 medium' },
      { name: 'Cauliflower', quantity: '1 medium head' },
      { name: 'Onions', quantity: '1 medium' },
      { name: 'Turmeric', quantity: '1/2 tsp' },
      { name: 'Cumin Seeds', quantity: '1 tsp' },
      { name: 'Coriander Powder', quantity: '1 tsp' },
    ],
  },
  {
    id: 13,
    name: 'Rajma',
    description:
      'Red kidney beans cooked in a spiced tomato-based gravy, a comfort food from North India.',
    image:
      'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Red Kidney Beans', quantity: '2 cups' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Tomatoes', quantity: '3 medium' },
      { name: 'Ginger-Garlic Paste', quantity: '1 tbsp' },
      { name: 'Cumin Powder', quantity: '1 tsp' },
      { name: 'Coriander Powder', quantity: '1 tsp' },
    ],
  },
  {
    id: 14,
    name: 'Idli',
    description:
      'Soft, steamed rice cakes made from fermented rice and lentil batter, served with coconut chutney and sambar.',
    image:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80',
    mealType: 'BREAKFAST',
    type: 'VEG',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Idli Rice', quantity: '3 cups' },
      { name: 'Black Lentils', quantity: '1 cup' },
      { name: 'Fenugreek Seeds', quantity: '1 tsp' },
      { name: 'Salt', quantity: '1 tsp' },
    ],
  },
  {
    id: 15,
    name: 'Vada Pav',
    description:
      "Mumbai's famous street food - spiced potato dumpling served in a bun with chutneys.",
    image:
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
    mealType: 'SNACKS',
    type: 'VEG',
    cuisine: 'Maharashtrian',
    ingredients: [
      { name: 'Potatoes', quantity: '4 large' },
      { name: 'Pav Bread', quantity: '6 pieces' },
      { name: 'Chickpea Flour', quantity: '1 cup' },
      { name: 'Green Chilies', quantity: '3-4' },
      { name: 'Mustard Seeds', quantity: '1 tsp' },
      { name: 'Curry Leaves', quantity: '8-10' },
    ],
  },
  {
    id: 16,
    name: 'Chicken Tikka Masala',
    description:
      'Grilled chicken tikka simmered in a creamy, spiced tomato sauce with aromatic herbs.',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Chicken', quantity: '750g' },
      { name: 'Heavy Cream', quantity: '1/2 cup' },
      { name: 'Tomato Puree', quantity: '1 cup' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Garam Masala', quantity: '1 tbsp' },
      { name: 'Fenugreek Leaves', quantity: '2 tbsp' },
    ],
  },
  {
    id: 17,
    name: 'Pani Puri',
    description:
      'Crispy hollow puris filled with spiced water, tamarind chutney, and various fillings.',
    image:
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
    mealType: 'SNACKS',
    type: 'VEG',
    cuisine: 'Street Food',
    ingredients: [
      { name: 'Semolina', quantity: '1 cup' },
      { name: 'Chickpeas', quantity: '1/2 cup' },
      { name: 'Potatoes', quantity: '2 medium' },
      { name: 'Tamarind', quantity: '2 tbsp' },
      { name: 'Mint Leaves', quantity: '1/2 cup' },
      { name: 'Black Salt', quantity: '1 tsp' },
    ],
  },
  {
    id: 18,
    name: 'Gulab Jamun',
    description:
      'Soft milk-solid dumplings soaked in rose-flavored sugar syrup, a beloved Indian dessert.',
    image:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    mealType: 'DESSERT',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Milk Powder', quantity: '1 cup' },
      { name: 'Sugar', quantity: '2 cups' },
      { name: 'Cardamom', quantity: '5-6 pods' },
      { name: 'Rose Water', quantity: '1 tbsp' },
      { name: 'Ghee', quantity: '2 tbsp' },
    ],
  },
  {
    id: 19,
    name: 'Rasgulla',
    description:
      'Spongy white cottage cheese balls cooked in light sugar syrup, a famous Bengali sweet.',
    image:
      'https://images.unsplash.com/photo-1714799263412-2e0c1f875959?q=80&w=1130&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    mealType: 'DESSERT',
    type: 'VEG',
    cuisine: 'Bengali',
    ingredients: [
      { name: 'Chhena', quantity: '200g' },
      { name: 'Sugar', quantity: '1 cup' },
      { name: 'Water', quantity: '3 cups' },
      { name: 'Cardamom', quantity: '3-4 pods' },
    ],
  },
  {
    id: 20,
    name: 'Naan',
    description:
      'Soft, pillowy Indian bread baked in a tandoor oven, perfect for scooping up curries.',
    image:
      'https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80',
    mealType: 'SIDES',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'All Purpose Flour', quantity: '2 cups' },
      { name: 'Yogurt', quantity: '1/2 cup' },
      { name: 'Baking Powder', quantity: '1 tsp' },
      { name: 'Salt', quantity: '1 tsp' },
      { name: 'Sugar', quantity: '1 tsp' },
    ],
  },
  {
    id: 21,
    name: 'Mutton Keema',
    description:
      'Spiced minced mutton cooked with onions, tomatoes, and aromatic herbs and spices.',
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Minced Mutton', quantity: '500g' },
      { name: 'Onions', quantity: '3 medium' },
      { name: 'Tomatoes', quantity: '2 medium' },
      { name: 'Ginger-Garlic Paste', quantity: '2 tbsp' },
      { name: 'Red Chili Powder', quantity: '1 tbsp' },
      { name: 'Garam Masala', quantity: '1 tsp' },
    ],
  },
  {
    id: 22,
    name: 'Prawn Curry',
    description:
      'Fresh prawns cooked in coconut milk with curry leaves, mustard seeds, and coastal spices.',
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'Coastal Indian',
    ingredients: [
      { name: 'Prawns', quantity: '500g' },
      { name: 'Coconut Milk', quantity: '1 cup' },
      { name: 'Curry Leaves', quantity: '15-20' },
      { name: 'Kokum', quantity: '4-5 pieces' },
      { name: 'Green Chilies', quantity: '3-4' },
      { name: 'Ginger', quantity: '2 inch piece' },
    ],
  },
  {
    id: 23,
    name: 'Bhel Puri',
    description:
      'Crunchy mix of puffed rice, sev, vegetables, and chutneys - a popular Mumbai street snack.',
    image:
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
    mealType: 'SNACKS',
    type: 'VEG',
    cuisine: 'Street Food',
    ingredients: [
      { name: 'Puffed Rice', quantity: '2 cups' },
      { name: 'Sev', quantity: '1/2 cup' },
      { name: 'Onions', quantity: '1 medium' },
      { name: 'Tomatoes', quantity: '1 medium' },
      { name: 'Tamarind Chutney', quantity: '3 tbsp' },
      { name: 'Green Chutney', quantity: '2 tbsp' },
    ],
  },
  {
    id: 24,
    name: 'Kadai Paneer',
    description:
      'Cottage cheese cooked with bell peppers in a spicy tomato-based gravy with kadai masala.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Paneer', quantity: '300g' },
      { name: 'Bell Peppers', quantity: '2 large' },
      { name: 'Tomatoes', quantity: '3 medium' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Kadai Masala', quantity: '2 tbsp' },
      { name: 'Coriander Seeds', quantity: '1 tbsp' },
    ],
  },
  {
    id: 25,
    name: 'Uttapam',
    description:
      'Thick South Indian pancake topped with vegetables, made from fermented rice and lentil batter.',
    image:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80',
    mealType: 'BREAKFAST',
    type: 'VEG',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Dosa Batter', quantity: '2 cups' },
      { name: 'Onions', quantity: '1 medium' },
      { name: 'Tomatoes', quantity: '1 medium' },
      { name: 'Green Chilies', quantity: '2-3' },
      { name: 'Coriander Leaves', quantity: '2 tbsp' },
    ],
  },
  {
    id: 26,
    name: 'Malai Kofta',
    description:
      'Deep-fried paneer and potato dumplings served in a rich, creamy tomato-based gravy.',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Paneer', quantity: '200g' },
      { name: 'Potatoes', quantity: '2 medium' },
      { name: 'Heavy Cream', quantity: '1/2 cup' },
      { name: 'Cashews', quantity: '1/4 cup' },
      { name: 'Tomatoes', quantity: '4 medium' },
      { name: 'Onions', quantity: '2 medium' },
    ],
  },
  {
    id: 27,
    name: 'Chicken Biryani',
    description:
      'Aromatic basmati rice layered with marinated chicken, cooked with saffron and traditional spices.',
    image:
      'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1188&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    mealType: 'MAIN COURSE',
    type: 'NON-VEG',
    cuisine: 'Hyderabadi',
    ingredients: [
      { name: 'Basmati Rice', quantity: '2 cups' },
      { name: 'Chicken', quantity: '750g' },
      { name: 'Saffron', quantity: '1 pinch' },
      { name: 'Fried Onions', quantity: '1 cup' },
      { name: 'Yogurt', quantity: '1/2 cup' },
      { name: 'Mint Leaves', quantity: '1/2 cup' },
    ],
  },
  {
    id: 28,
    name: 'Aloo Paratha',
    description:
      'Stuffed flatbread filled with spiced mashed potatoes, served with yogurt and pickle.',
    image:
      'https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80',
    mealType: 'BREAKFAST',
    type: 'VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Wheat Flour', quantity: '2 cups' },
      { name: 'Potatoes', quantity: '4 medium' },
      { name: 'Green Chilies', quantity: '2-3' },
      { name: 'Ginger', quantity: '1 inch piece' },
      { name: 'Coriander Leaves', quantity: '2 tbsp' },
      { name: 'Cumin Powder', quantity: '1 tsp' },
    ],
  },
  {
    id: 29,
    name: 'Dhokla',
    description:
      'Steamed savory cake made from fermented rice and chickpea flour, a Gujarati specialty.',
    image:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80',
    mealType: 'SNACKS',
    type: 'VEG',
    cuisine: 'Gujarati',
    ingredients: [
      { name: 'Chickpea Flour', quantity: '1 cup' },
      { name: 'Yogurt', quantity: '1/2 cup' },
      { name: 'Ginger-Green Chili Paste', quantity: '1 tbsp' },
      { name: 'Eno Fruit Salt', quantity: '1 tsp' },
      { name: 'Mustard Seeds', quantity: '1 tsp' },
      { name: 'Curry Leaves', quantity: '8-10' },
    ],
  },
  {
    id: 30,
    name: 'Seekh Kebab',
    description:
      'Spiced minced meat shaped around skewers and grilled in a tandoor until perfectly charred.',
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
    mealType: 'STARTER',
    type: 'NON-VEG',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Minced Mutton', quantity: '500g' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Ginger-Garlic Paste', quantity: '2 tbsp' },
      { name: 'Red Chili Powder', quantity: '1 tbsp' },
      { name: 'Garam Masala', quantity: '1 tsp' },
      { name: 'Fresh Mint', quantity: '2 tbsp' },
    ],
  },
  {
    id: 31,
    name: 'Rasam',
    description:
      'Tangy South Indian soup made with tamarind, tomatoes, and aromatic spices, served with rice.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
    mealType: 'SOUP',
    type: 'VEG',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Tamarind', quantity: '2 tbsp' },
      { name: 'Tomatoes', quantity: '3 medium' },
      { name: 'Rasam Powder', quantity: '2 tbsp' },
      { name: 'Curry Leaves', quantity: '15-20' },
      { name: 'Mustard Seeds', quantity: '1 tsp' },
      { name: 'Asafoetida', quantity: '1/4 tsp' },
    ],
  },
  {
    id: 32,
    name: 'Pav Bhaji',
    description:
      'Spicy mixed vegetable curry served with buttered bread rolls, a Mumbai street food favorite.',
    image:
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    cuisine: 'Maharashtrian',
    ingredients: [
      { name: 'Mixed Vegetables', quantity: '3 cups' },
      { name: 'Pav Bread', quantity: '8 pieces' },
      { name: 'Pav Bhaji Masala', quantity: '3 tbsp' },
      { name: 'Butter', quantity: '4 tbsp' },
      { name: 'Onions', quantity: '2 medium' },
      { name: 'Tomatoes', quantity: '3 medium' },
    ],
  },
];

export default dishes;