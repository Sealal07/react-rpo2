// типизируем пропсы
interface ScoreProps {
    teamA: string;
    teamB: string;
    scoreA: number;
    scoreB: number;
}

// компонент
export function ScoreBoard({teamA, teamB, scoreA, scoreB}: ScoreProps){
    return (
        <div style={{
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            margin: '12px 0'
        }}>
            <strong>{teamA}</strong>
            <span style={{background: '#f1f5f9', padding: '4px 12px', borderRadius: '6px'}}>
                {scoreA} : {scoreB}
            </span>
            <strong>{teamB}</strong>
        </div>
    );
}