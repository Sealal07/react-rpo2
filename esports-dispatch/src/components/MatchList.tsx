import type { Match } from "../types/tournament";
import { useDispatchContext } from "../context/DispatchContext";
import { MatchCard } from "./MatchCard";

interface MatchListProps{
    matches: Match[];
    onIncrementScore: (matchId: string, team: 'A'|'B')=>void;
}

export function MatchList({matches, onIncrementScore}: MatchListProps){
    // фильтры контекста
    const {discipline, stage} = useDispatchContext();

    const filteredMatches = matches.filter((m)=>{
        const matchesDiscipline = discipline === 'ALL' || m.discipline === discipline;
        const matchesStage = stage === 'ALL' || m.stage === stage;
        return matchesDiscipline && matchesStage;
    });
    if (filteredMatches.length === 0){
        return <p>Матчи не найдены</p>;
    }
    return (
        <div>
            {filteredMatches.map((match)=>(
                <MatchCard key={match.id} match={match} onIncrementScore={onIncrementScore} />
            ))}
        </div>
    );
}