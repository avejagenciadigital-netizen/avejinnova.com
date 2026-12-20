/*
 * Optional private variant video. Set src to ./video/<file>.mp4, ../media/<file>.mp4,
 * or an authorized HTTPS MP4/WebM. Examples of variant URLs:
 * ?lang=en&variante=personalizada, ?lang=fr&variante=ultra.
 * Keep src empty until the actual video is ready; no controls are then shown.
 */
window.BOTANICA_VIDEO = {
  personalizada: {src: '../media/boda-saludo-ia.mp4', titles: {es:'Saludo de ejemplo · generado con IA',en:'Sample greeting · AI-generated',fr:'Message de démonstration · généré par IA'}},
  ultra: {src: '../media/boda-ultra.mp4', titles: {es:'Película de muestra · generada con IA',en:'Sample film · AI-generated',fr:'Film de démonstration · généré par IA'}}
};
