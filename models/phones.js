// Central place to define available phone models
// You can add more manufacturers and models here.

const PHONES = {
  samsung: [
    {
      id: 'galaxy-s24',
      name: 'Galaxy S24',
      displayName: 'Samsung Galaxy S24',
    },
    {
      id: 'galaxy-s23',
      name: 'Galaxy S23',
      displayName: 'Samsung Galaxy S23',
    },
    {
      id: 'galaxy-a55',
      name: 'Galaxy A55',
      displayName: 'Samsung Galaxy A55',
    },
  ],
  apple: [
    {
      id: 'iphone-15-pro',
      name: 'iPhone 15 Pro',
      displayName: 'Apple iPhone 15 Pro',
    },
    {
      id: 'iphone-15',
      name: 'iPhone 15',
      displayName: 'Apple iPhone 15',
    },
    {
      id: 'iphone-14',
      name: 'iPhone 14',
      displayName: 'Apple iPhone 14',
    },
  ],
  google: [
    {
      id: 'pixel-9',
      name: 'Pixel 9',
      displayName: 'Google Pixel 9',
    },
    {
      id: 'pixel-8-pro',
      name: 'Pixel 8 Pro',
      displayName: 'Google Pixel 8 Pro',
    },
    {
      id: 'pixel-7a',
      name: 'Pixel 7a',
      displayName: 'Google Pixel 7a',
    },
  ],
};

module.exports = PHONES;

