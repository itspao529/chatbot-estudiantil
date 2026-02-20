import { qaDatabase } from '../data/qa';

export const findBestResponse = (userInput) => {
  const input = userInput.toLowerCase();
  let bestMatch = null;

  for (const cat of qaDatabase) {
    for (const item of cat.preguntas) {
      if (item.keywords.some(key => input.includes(key))) {
        return item.respuesta;
      }
    }
  }

  return "No estoy seguro de cómo ayudarte con eso. ¿Podrías intentar con otra palabra clave o contactar a Servicios Estudiantiles?";
};