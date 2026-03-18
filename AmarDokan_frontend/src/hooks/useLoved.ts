import { useState, useEffect } from 'react';

export interface LovedItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export function useLoved() {
  const [items, setItems] = useState<LovedItem[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedLoved = localStorage.getItem('amar-dukaan-loved');
    if (savedLoved) {
      try {
        setItems(JSON.parse(savedLoved));
      } catch (error) {
        console.error('Error loading loved items from localStorage:', error);
      }
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    console.log('useLoved: Saving to localStorage', items);
    localStorage.setItem('amar-dukaan-loved', JSON.stringify(items));
  }, [items]);

  const addItem = (product: LovedItem) => {
    console.log('useLoved: Adding item to loved', product);
    setItems(currentItems => {
      console.log('useLoved: Current items before adding', currentItems);
      const existingItem = currentItems.find(item => item.id === product.id);
      
      let newItems;
      if (!existingItem) {
        newItems = [...currentItems, product];
      } else {
        newItems = currentItems;
      }
      
      console.log('useLoved: New items after adding', newItems);
      return newItems;
    });
  };

  const removeItem = (productId: string) => {
    setItems(currentItems => currentItems.filter(item => item.id !== productId));
  };

  const toggleItem = (product: LovedItem) => {
    console.log('useLoved: toggleItem called for product', product);
    setItems(currentItems => {
      console.log('useLoved: Current items in toggleItem', currentItems);
      const exists = currentItems.some(item => item.id === product.id);
      console.log('useLoved: Item exists?', exists);
      
      let newItems;
      if (exists) {
        newItems = currentItems.filter(item => item.id !== product.id);
        console.log('useLoved: Removing item, new items:', newItems);
      } else {
        newItems = [...currentItems, product];
        console.log('useLoved: Adding item, new items:', newItems);
      }
      
      return newItems;
    });
  };

  const isLoved = (productId: string) => {
    return items.some(item => item.id === productId);
  };

  return {
    items,
    addItem,
    removeItem,
    toggleItem,
    isLoved
  };
}