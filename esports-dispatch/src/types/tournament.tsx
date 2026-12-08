// дисциплины
export type Discipline = 'ALL' | 'CS2' | 'Dota 2' | 'Valorant';

// турнирный этап
export type Stage = 'ALL' | 'Группа А' | 'Плей-офф';

// режим отображения
export type ViewMode = 'broadcast' | 'referee';

export interface Match {
    id: string;
    discipline: Discipline;
    stage: Stage;
    teamA: string;
    teamB: string;
    scoreA: number;
    scoreB: number;
    startTime: string;
    status: 'LIVE' | 'SCHEDULED' | 'FINISHED';
    refereeNote: string; //только для судейского режима
}