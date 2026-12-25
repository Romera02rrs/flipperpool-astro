import { handle } from '@astrojs/cloudflare/handler';

// El Durable Object tiene que exportarse desde la entrada del Worker
export { ChatStore } from './chat/store';

export default { fetch: handle };
