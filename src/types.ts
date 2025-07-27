/*
 * types.ts
 */
export interface Application {
    id: number;
    name: string;
    technologyCount: number;
}

export interface RadarCategory {
    name: string;
    technologies: string[];
    usedTechnologies: string[];
}

export interface ApplicationDetail {
    id: number;
    name: string;
    radars: RadarCategory[];
}
