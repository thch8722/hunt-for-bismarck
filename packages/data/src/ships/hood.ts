

// data/src/ships/hood.ts


import {
    british15InchGun,
    type Ship,
    type ShipClass,
    type Sensor,
    type ArmourSection,
    type Turret,
    type DamageableComponent, type ShipState
} from "@hfb/domain";


const hoodSensors: Sensor[] = [
    {
        id: "type-279",
        name: "Type 279",
        category: "air-search-radar"
    },
    {
        id: "type-284",
        name: "Type 284",
        category: "fire-control-radar"
    }
];

const hoodArmour: ArmourSection[] = [
    {
        id: "main-belt",
        name: "Main belt",
        thicknessMm: 305,
        maxHP: 100,
        currentHP: 100
    },
    {
        id: "armoured-deck",
        name: "Armoured deck",
        thicknessMm: 76,
        maxHP: 100,
        currentHP: 100
    }
];

const hoodTurrets: Turret[] = [
    {
        id: "a-turret",
        name: "A turret",
        maxHP: 100,
        currentHP: 100,
        armour: []
    },
    {
        id: "b-turret",
        name: "B turret",
        maxHP: 100,
        currentHP: 100,
        armour: []
    },
    {
        id: "x-turret",
        name: "X turret",
        maxHP: 100,
        currentHP: 100,
        armour: []
    },
    {
        id: "y-turret",
        name: "Y turret",
        maxHP: 100,
        currentHP: 100,
        armour: []
    }
];

const hoodComponents: DamageableComponent[] = [
    {
        id: "rudder",
        name: "Rudder and steering",
        maxHP: 100,
        currentHP: 100
    },
    {
        id: "propulsion",
        name: "Propulsion",
        maxHP: 100,
        currentHP: 100
    },
    {
        id: "type-279",
        name: "Air-warning radar",
        maxHP: 30,
        currentHP: 30
    },
    {
        id: "type-284",
        name: "Gunnery radar",
        maxHP: 30,
        currentHP: 30
    },
    {
        id: "fire-control",
        name: "Main battery fire control",
        maxHP: 60,
        currentHP: 60
    },
    {
        id: "bridge",
        name: "Bridge and command",
        maxHP: 60,
        currentHP: 60
    }
];

export const hmsHoodInitialState: ShipState = {
    shipId: "hms-hood",
    classId: "admiral-class",

    movement: {
        position: {
            x: 0,
            y: 0
        },
        heading: 270,
        speedOrder: "cruise",
        actualSpeed: 0
    },
    fuel: {
        capacity: 0, // TODO: research historical capacity
        current: 0
    },

    ammunition: [],

    supplies: {
        food: 0,
        freshWater: 0,
        spareParts: 0
    },
    armour: hoodArmour,
    turrets: hoodTurrets,
    components: hoodComponents,
};

// Ship classes:
export const admiralClass: ShipClass = {
    id: "admiral-class",
    name: "Admiral class",
    nation: "britain",
    type: "battlecruiser",

    armament: {
        mainGuns: [
            {
                weapon: british15InchGun,
                quantity: 8
            }
        ],
        secondaryGuns: [],
        antiAircraft: [],
        torpedoes: [],
        depthCharges: []
    },

    sensors: hoodSensors,

    speedProfile: [
        { order: "slow", speedKnots: 8, fuelTonnesPerHour: null },
        { order: "half", speedKnots: 14, fuelTonnesPerHour: null },
        { order: "cruise", speedKnots: 20, fuelTonnesPerHour: null },
        { order: "full", speedKnots: 29, fuelTonnesPerHour: null }
    ]
};



// Actual ship definitions:
export const hmsHood: Ship = {
    id: "hms-hood",
    name: "HMS Hood",
    classId: "admiral-class",
    commissioned: "1920-05-15",
    role: "combat"
};