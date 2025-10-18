const API_URL = 'https://api.dicionario-aberto.net/random';

export const fetchRandomWord = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return {
      word: data.word.toUpperCase(),
      category: 'Palavra Aleatória'
    };
  } catch (error) {
    console.error('Erro ao buscar palavra da API:', error);
    return null;
  }
};