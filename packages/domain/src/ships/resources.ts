export interface ShipFuel {
    capacity: number;       // tonnes
    current: number;        // tonnes
}

export interface ShipAmmunition {
    weaponId: string;
    capacity: number;       // rounds
    current: number;        // rounds
}

export interface ShipSupplies {
    food: number;           // days of supply
    freshWater: number;     // tonnes
    spareParts: number;     // tonnes
}