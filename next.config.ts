import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Next 16 génère/complète AGENTS.md à chaque `next dev` : désactivé (AGENTS.md est écrit à la main)
  agentRules: false,
};

export default nextConfig;
