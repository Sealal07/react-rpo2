import type { Match } from "../types/tournament";
import { ScoreBoard } from "./ScoreBoard";
import { RefereeControls } from "./RefereeControls";

interface MatchCardProps{
    match: Match;
    onIncrementScore: (matchId: string, team: 'A' | 'B')=>void;
}
export function MatchCard({ match, onIncrementScore }: MatchCardProps) {
  return (
    <div style={{ 
      border: '1px solid #dfcbe1ff', 
      borderRadius: '10px', 
      padding: '16px', 
      background: '#fff' 
      }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        color: '#69475fff' 
        }}>
        <span>{match.discipline} - {match.stage}</span>
        <span>{match.status}</span>
      </div>

      <ScoreBoard
        teamA={match.teamA}
        teamB={match.teamB}
        scoreA={match.scoreA}
        scoreB={match.scoreB}
      />

      <div style={{color: '#8a648bff' }}>
        Начало: {match.startTime}
      </div>

      <RefereeControls 
        matchId={match.id}
        teamA={match.teamA}
        teamB={match.teamB}
        refereeNote={match.refereeNote}
        onIncrementScore={onIncrementScore}
      />
    </div>
  );
}