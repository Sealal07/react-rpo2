import type { Match } from "../types/tournament";


export const INITIAL_MATCHES: Match[] = [
    {
        id: 'm-101',
        discipline: 'CS2',
        stage: 'Группа А',
        teamA: 'CW',
        teamB: 'NF',
        scoreA: 11,
        scoreB: 9,
        startTime: '14:00',
        status: 'LIVE',
        refereeNote: 'Использован тайм-аут NF на 18ой минуте'
    },
    {
        id: 'm-102',
        discipline: 'Valorant',
        stage: 'Группа А',
        teamA: 'V',
        teamB: 'S',
        scoreA: 0,
        scoreB: 0,
        startTime: '17:00',
        status: 'SCHEDULED',
        refereeNote: 'Ожидание подключения'
    }
];