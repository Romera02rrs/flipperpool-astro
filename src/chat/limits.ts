/** Límites de uso del chat. Los comparten el navegador y el servidor; el que manda es el servidor. */
export const LIMITS = {
  /** Caracteres por mensaje del visitante */
  messageChars: 500,
  /** Mensajes del visitante por conversación */
  messagesPerConversation: 20,
  /** Por visitante (IP) y día */
  conversationsPerIpDay: 10,
  messagesPerIpDay: 60,
  /** De toda la web al día: techo de gasto en DeepSeek */
  messagesPerDay: 1000,
  /** Correos de solicitud por conversación (el primero y sus correcciones) */
  leadsPerConversation: 3,
};
