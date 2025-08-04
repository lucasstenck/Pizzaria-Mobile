import { Product } from '../types';

export const products: Product[] = [
  // Pizzas em destaque
  {
    id: '1',
    name: 'Frango com Catupiry',
    description: 'Molho de tomate, mussarela, frango desfiado, Catupiry original e orégano.',
    price: 45.90,
    category: 'pizza',
    image: require('../../assets/images/c40b7a62-9fab-4e10-95c0-5612509e9084.png'),
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Quatro Queijos',
    description: 'Molho de tomate, mussarela, provolone, parmesão, gorgonzola e orégano.',
    price: 42.90,
    category: 'pizza',
    image: require('../../assets/images/bdc1ecff-221f-4106-9def-6013a8c0736a.png'),
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Camarão com Cream Cheese',
    description: 'Molho especial, camarão salteado, cream cheese, cebolinha e orégano.',
    price: 58.90,
    category: 'pizza',
    image: require('../../assets/images/55e9f8b8-ec0d-4a70-889a-f6371ff47b6b.png'),
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Chocolate com Morango',
    description: 'Deliciosa pizza com chocolate derretido e fatias de morango fresco.',
    price: 38.90,
    category: 'doce',
    image: require('../../assets/images/cf13ebb1-6215-4b0a-a7b1-bc867ca47508.png'),
    isFeatured: true,
  },
  
  // Bebidas
  {
    id: '5',
    name: 'Coca Cola',
    description: 'Refrigerante Coca Cola 350ml',
    price: 6.90,
    category: 'bebida',
    image: require('../../assets/images/28fbaa3e-1c64-46a1-8bcc-fdb3a3d206cb.png'),
  },
  {
    id: '6',
    name: 'Guaraná',
    description: 'Refrigerante Guaraná 350ml',
    price: 6.90,
    category: 'bebida',
    image: require('../../assets/images/3761714f-a8a3-4663-947b-f4b505453e14.png'),
  },
  {
    id: '7',
    name: 'Água Mineral',
    description: 'Água Mineral 500ml',
    price: 3.90,
    category: 'bebida',
    image: require('../../assets/images/1ffc17c1-e867-4920-aec1-755f8823fd35.png'),
  },
  
  // Combos
  {
    id: '8',
    name: 'Combo Família',
    description: '1 Pizza Grande (Tradicional ou Especial) + Refri 2L + Borda Recheada Grátis.',
    price: 89.90,
    category: 'combo',
    image: require('../../assets/images/46b1195b-615c-45c8-a341-f000c84857c8.png'),
    isFeatured: true,
  },
  {
    id: '9',
    name: 'Combo Vegetariano',
    description: '1 Pizza Média (Vegetariana) + Salada Pequena + Suco Detox.',
    price: 65.90,
    category: 'combo',
    image: require('../../assets/images/eda893a3-431e-405c-a46c-f05ab4f95c94.png'),
  },
  {
    id: '10',
    name: 'Combo Kids',
    description: '1 Mini Pizza de Brigadeiro + Batata Frita Média + Suco Natural.',
    price: 32.90,
    category: 'combo',
    image: require('../../assets/images/4a3643d6-0020-48e2-bc9b-18f21a4972a8.png'),
  },
  {
    id: '11',
    name: 'Combo Amigos',
    description: '1 Pizza Grande (Especial) + 6 Cervejas Long Neck (330ml).',
    price: 129.90,
    category: 'combo',
    image: require('../../assets/images/1ad96bea-fbab-44a1-b83b-9f0e471fc1df.png'),
  },
  {
    id: '12',
    name: 'Combo Individual',
    description: '1 Mini Pizza (Tradicional) + 1 Bebida lata.',
    price: 25.90,
    category: 'combo',
    image: require('../../assets/images/5a4cdefa-1693-4068-b0bc-db572b9a7536.png'),
  },
  {
    id: '13',
    name: 'Combo Duplo',
    description: '2 Pizzas Médias (Tradicionais) + Refri 1L.',
    price: 75.90,
    category: 'combo',
    image: require('../../assets/images/66d14778-99c9-4d49-bf47-7a9d41c435cc.png'),
  },
];

export const getFeaturedProducts = () => products.filter(p => p.isFeatured);
export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getProductsByCategory = (category: string) => products.filter(p => p.category === category); 