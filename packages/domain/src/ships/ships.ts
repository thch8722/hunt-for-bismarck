import type {NationId} from "../nations";
import type {Weapon} from "../weapons/weapons";
import type {Sensor} from "../sensors/sensors";
import type {ArmourSection, DamageableComponent, Turret} from "./damage";
import type {Position} from "../types";
import type {ShipAmmunition, ShipFuel, ShipSupplies} from "./resources";

export type ShipType =
    | "battleship"
    | "battlecruiser"
    | "cruiser"
    | "destroyer"
    | "aircraft-carrier"
    | "submarine"
    | "merchant-ship"
    | "supply-ship"
    | "patrol-ship";

export type ShipRole =
    | "combat"
    | "escort"
    | "merchant"
    | "tanker"
    | "troop-transport"
    | "reconnaissance"
    | "support";

export interface ShipWeapon {
    weapon: Weapon;
    quantity: number;
}

export interface ShipArmament {
    mainGuns: ShipWeapon[];
    secondaryGuns: ShipWeapon[];
    antiAircraft: ShipWeapon[];
    torpedoes: ShipWeapon[];
    depthCharges: ShipWeapon[];
}

export interface ShipClass {
    id: string;
    name: string;
    nation: NationId;
    type: ShipType;

    armament: ShipArmament;
    sensors: Sensor[];

    speedProfile: SpeedProfile[];
}

export interface Ship {
    id: string;
    name: string;
    classId: string;
    commissioned: string;
    role: ShipRole;
}

export interface WeaponInstallation {
    weaponId: string;
    mountCount: number;
    barrelsPerMount: number;
}

export interface ShipState {
    shipId: string;
    classId: string;

    movement: ShipMovement;

    armour: ArmourSection[];
    turrets: Turret[];
    components: DamageableComponent[];

    fuel: ShipFuel;
    ammunition: ShipAmmunition[];
    supplies: ShipSupplies;
}

export interface ShipMovement {
    position: Position;
    heading: number;          // degrees, 000 = North
    speedOrder: SpeedOrder;
    actualSpeed: number;      // knots
}

export type SpeedOrder =
    | "slow"
    | "half"
    | "cruise"
    | "full";

export interface SpeedProfile {
    order: SpeedOrder;
    speedKnots: number;
    fuelTonnesPerHour: number | null; // null = not yet researched
}