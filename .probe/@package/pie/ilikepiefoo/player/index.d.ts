import { $DamageScaling_, $DeathMessageType_, $DamageEffects_, $DamageType_, $DamageSource } from "@package/net/minecraft/world/damagesource";

declare module "@package/pie/ilikepiefoo/player" {
    export class $CustomDamageSourceJS extends $DamageSource {
        static custom(arg0: string, arg1: number, arg2: $DamageEffects_): $CustomDamageSourceJS;
        static custom(arg0: string, arg1: $DamageScaling_, arg2: number, arg3: $DamageEffects_): $CustomDamageSourceJS;
        static custom(arg0: string, arg1: $DamageScaling_, arg2: number, arg3: $DamageEffects_, arg4: $DeathMessageType_): $CustomDamageSourceJS;
        static custom(arg0: string, arg1: number): $CustomDamageSourceJS;
        static custom(arg0: string): $CustomDamageSourceJS;
        constructor(arg0: $DamageType_);
    }
}
