



export interface DamageableComponent {
    id: string;
    name: string;
    maxHP: number;
    currentHP: number;
}

export interface ArmourSection extends DamageableComponent {
    thicknessMm: number;
}

export interface Turret extends DamageableComponent {
    armour: ArmourSection[];
}
