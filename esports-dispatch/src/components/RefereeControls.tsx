import { useDispatchContext } from "../context/DispatchContext";

interface RefereeControlsProps{
    matchId: string;
    teamA: string;
    teamB: string;
    refereeNote: string;
    onIncrementScore: (matchId: string, team: 'A' | 'B')=> void;
};

export function RefereeControls({
    matchId, teamA, teamB, refereeNote, onIncrementScore
}: RefereeControlsProps){
    //глобальный режим из контекста
    const {viewMode} = useDispatchContext();
    if (viewMode !== 'referee'){
        return null;
    }
    return (
        <div>
            <p>
                Судейский протокол: {refereeNote}
            </p>
            <div>
                <button onClick={()=>onIncrementScore(matchId, 'A')}>
                    +1 {teamA}
                </button>
                 <button onClick={()=>onIncrementScore(matchId, 'B')}>
                    +1 {teamB}
                </button>
            </div>
        </div>
    );
}