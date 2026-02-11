import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export interface AtwoodState {
    m1: number; // kg (left mass)
    m2: number; // kg (right mass)
    g: number;  // m/s^2
}

export interface AtwoodResults {
    acceleration: number; // m/s^2. Positive means m2 goes down (m1 goes up).
    tension: number;      // Newtons
    isMoving: boolean;
    direction: "left-down" | "right-down" | "balanced";
}

export function useAtwoodMachine(initialState: AtwoodState = { m1: 5, m2: 10, g: 9.81 }) {
    const searchParams = useSearchParams();
    const [params, setParams] = useState<AtwoodState>(initialState);

    useEffect(() => {
        if (searchParams.size > 0) {
            const m1 = parseFloat(searchParams.get("m1") || "") || initialState.m1;
            const m2 = parseFloat(searchParams.get("m2") || "") || initialState.m2;
            const g = parseFloat(searchParams.get("gravity") || "") || initialState.g;

            setParams({ m1, m2, g });
        }
    }, [searchParams]);

    const results = useMemo<AtwoodResults>(() => {
        const { m1, m2, g } = params;

        // a = (m2 - m1)g / (m1 + m2)
        // If m2 > m1, a is positive (m2 goes down)
        // If m1 > m2, a is negative (m1 goes down)

        const totalMass = m1 + m2;
        const netForce = (m2 - m1) * g;
        const acceleration = netForce / totalMass;

        // T = 2*m1*m2*g / (m1+m2)
        const tension = (2 * m1 * m2 * g) / totalMass;

        let direction: AtwoodResults["direction"] = "balanced";
        if (acceleration > 0) direction = "right-down";
        else if (acceleration < 0) direction = "left-down";

        return {
            acceleration,
            tension,
            isMoving: Math.abs(acceleration) > 0.001,
            direction
        };
    }, [params]);

    const updateParam = (key: keyof AtwoodState, value: number) => {
        setParams(prev => ({ ...prev, [key]: value }));
    };

    return {
        params,
        updateParam,
        results,
    };
}
