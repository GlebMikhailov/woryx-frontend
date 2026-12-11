export interface CommunityChannel {
  id: string;
  name: string;
  href: string;
  text: string;
}

/**
 * Empty on purpose: no public channel exists yet, and a link that goes nowhere
 * is worse than saying so. Add a channel here and the page renders it.
 */
export const channels: CommunityChannel[] = [];
