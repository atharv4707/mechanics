import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export interface InclinedPlaneState {
    mass: number; // kg
    angle: number; // degrees
    mu: number; // coefficient of friction
    g: number; // m/s^2
}

export interface InclinedPlaneResults {
    weight: number;      // mg
    normal: number;      // mg cos(theta)
    weightX: number;     // mg sin(theta) - component parallel to plane
    weightY: number;     // mg cos(theta) - component perpendicular to plane
    friction: number;    // mu * N
    netForce: number;    // wx - f
    acceleration: number; // netForce / m
    isMoving: boolean;
}

export function useInclinedPlane(initialState: InclinedPlaneState = { mass: 10, angle: 30, mu: 0.1, g: 9.81 }) {
    const searchParams = useSearchParams();
    const [params, setParams] = useState<InclinedPlaneState>(initialState);

    useEffect(() => {
        if (searchParams.size > 0) {
            const mass = parseFloat(searchParams.get("mass") || "") || initialState.mass;
            const angle = parseFloat(searchParams.get("angle") || "") || initialState.angle;
            const mu = parseFloat(searchParams.get("friction") || "") || initialState.mu; // API sends 'friction', hook uses 'mu'
            const g = parseFloat(searchParams.get("gravity") || "") || initialState.g;

            setParams({ mass, angle, mu, g });
        }
    }, [searchParams]);

    const results = useMemo<InclinedPlaneResults>(() => {
        const { mass, angle, mu, g } = params;

        // Convert angle to radians
        const thetaRad = (angle * Math.PI) / 180;

        // 1. Calculate Weight
        const weight = mass * g;

        // 2. Components of Weight
        // Parallel to plane (down the ramp)
        const weightX = weight * Math.sin(thetaRad);
        // Perpendicular to plane (into the ramp)
        const weightY = weight * Math.cos(thetaRad);

        // 3. Normal Force
        // In this simple case, Normal force balances perpendicular weight component
        const normal = weightY;

        // 4. Max Static Friction (assuming kinetic = static for simplicity usually, 
        // but here we can just model kinetic if moving or max static check)
        // For simplicity in this viz, we calculate friction based on motion direction.
        // Force pulling down is weightX.

        let friction = 0;
        let netForce = 0;
        let acceleration = 0;
        let isMoving = false;

        // Max potential friction
        const maxFriction = mu * normal;

        if (weightX > maxFriction) {
            // It moves down
            friction = maxFriction; // Kinetic friction (using same mu for simplicity)
            netForce = weightX - friction;
            acceleration = netForce / mass;
            isMoving = true;
        } else {
            // It stays still (Static friction matches the pulling force)
            friction = weightX;
            netForce = 0;
            acceleration = 0;
            isMoving = false;
        }

        return {
            weight,
            normal,
            weightX,
            weightY,
            friction,
            netForce,
            acceleration,
            isMoving,
        };
    }, [params]);

    const updateParam = (key: keyof InclinedPlaneState, value: number) => {
        setParams(prev => ({ ...prev, [key]: value }));
    };

    return {
        params,
        updateParam,
        results,
    };
}
