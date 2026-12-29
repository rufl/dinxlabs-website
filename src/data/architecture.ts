import architectureSource from '../content/architecture-copy.json';

export type ArchitectureLocale = 'pt-BR' | 'pt-PT' | 'es' | 'en';
export const architectureCopy = JSON.parse(architectureSource.content) as Record<ArchitectureLocale, any>;

