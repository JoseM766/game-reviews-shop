// Devuelve el nombre de clase CSS según el puntaje, estilo Metacritic:
// verde = muy bueno, amarillo = mixto, rojo = flojo.
export const getScoreClass = (rating) => {
  if (rating >= 4.5) return "score-great";
  if (rating >= 3.5) return "score-mixed";
  return "score-low";
};