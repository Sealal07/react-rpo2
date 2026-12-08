import { useState } from "react";
import { INITIAL_MATCHES } from "./data/matches";
import type { Match } from "./types/tournament";
import { DispatchProvider } from "./context/DispatchContext";
import { ControlPanel } from "./components/ControlPanel";
import { MatchList } from "./components/MatchList";

export default function App(){
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const hendleIncrementScore = (matchId: string, team: 'A' | 'B')=>{
    setMatches((prev)=> prev.map((m)=>{
      if (m.id !== matchId) return m;
      return team === 'A'
        ? {...m, scoreA: m.scoreA + 1}
        : {...m, scoreB: m.scoreB + 1};
    }))
  }
}