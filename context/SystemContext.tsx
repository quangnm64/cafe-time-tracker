'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Store, Position, stores as mockStores, positions as mockPositions } from '../data/stores';
import { Shift, shifts as mockShifts } from '../data/shifts';

interface SystemContextType {
    stores: Store[];
    positions: Position[];
    shifts: Shift[];
    isLoading: boolean;
    refreshSystemData: () => Promise<void>;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

export function SystemProvider({ children }: { children: React.ReactNode }) {
    const [stores, setStores] = useState<Store[]>([]);
    const [positions, setPositions] = useState<Position[]>([]);
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const loadSystemData = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        setStores(mockStores);
        setPositions(mockPositions);
        setShifts(mockShifts);

        setIsLoading(false);
    };

    useEffect(() => {
        loadSystemData();
    }, []);

    return (
        <SystemContext.Provider
            value={{
                stores,
                positions,
                shifts,
                isLoading,
                refreshSystemData: loadSystemData
            }}
        >
            {children}
        </SystemContext.Provider>
    );
}

export function useSystemData() {
    const context = useContext(SystemContext);
    if (context === undefined) {
        throw new Error('useSystemData must be used within a SystemProvider');
    }
    return context;
}
