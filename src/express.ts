import type { InertiaInterface } from './inertia.interface';

declare global {
  namespace Express {
    interface Response {
      inertia: InertiaInterface;
    }
  }
}

export {};
