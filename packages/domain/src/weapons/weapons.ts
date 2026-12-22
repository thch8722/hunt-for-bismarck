export type WeaponCategory =
  | "naval-gun"
  | "torpedo"
  | "bomb"
  | "depth-charge"
  | "anti-aircraft"
  | "rocket";

export interface Weapon {
  id: string;
  name: string;
  category: WeaponCategory;
}

export interface Torpedo extends Weapon {
  category: "torpedo";

  speed: number;          // knots
  range: number;          // nautical miles
  warheadWeight: number;  // kg
}

export interface Bomb extends Weapon {
  category: "bomb";

  weight: number;         // kg
  warheadWeight: number;  // kg
}

export interface DepthCharge extends Weapon {
  category: "depth-charge";

  explosiveWeight: number; // kg
  maximumDepth: number;    // metres
}

export interface NavalGun extends Weapon {
  category: "naval-gun";

  calibreMm: number;
  /*
  muzzleVelocity: number; // metres per second
  rateOfFire: number;     // rounds per minute, per barrel
  maximumRange: number;   // metres
  effectiveRange: number; // metres
  shellWeight: number;    // kg

   */
}

export const british15InchGun: NavalGun = {
  id: "british-15-inch-mark-i",
  name: "BL 15-inch Mark I",
  category: "naval-gun",
  calibreMm: 381
};