import { createContext, useState, useContext, type ReactNode } from "react";
import type { Discipline, Stage, ViewMode } from "../types/tournament";

// описание объекта контекста
interface DispatchContextType{
    discipline: Discipline;
    setDiscipline: (value: Discipline) => void;
    stage: Stage;
    setStage: (value: Stage) => void;
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void; 
};

// создание объекта контекста
const DispatchContext = createContext<DispatchContextType | null>(null);

export function DispatchProvider({children}: {children: ReactNode}){
    const [discipline, setDiscipline] = useState<Discipline>('ALL');
    const [stage, setStage] = useState<Stage>('ALL');
    const [viewMode, setViewMode] = useState<ViewMode>('broadcast');

    return (
        <DispatchContext.Provider 
        value={{
            discipline, setDiscipline, stage, setStage, viewMode, setViewMode
        }}>
            {children}
        </DispatchContext.Provider>
    );
}
export function useDispatchContext(){
    const context = useContext(DispatchContext);
    if (!context){
        throw new Error('useDispatchContext не используется');
    }
    return context;
}

