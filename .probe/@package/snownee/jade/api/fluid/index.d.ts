import { $Codec } from "@package/com/mojang/serialization";
import { $Fluid_, $Fluid } from "@package/net/minecraft/world/level/material";
import { $DataComponentPatch_, $DataComponentPatch } from "@package/net/minecraft/core/component";

declare module "@package/snownee/jade/api/fluid" {
    export class $JadeFluidObject {
        static of(arg0: $Fluid_, arg1: number): $JadeFluidObject;
        static of(arg0: $Fluid_, arg1: number, arg2: $DataComponentPatch_): $JadeFluidObject;
        static of(arg0: $Fluid_): $JadeFluidObject;
        isEmpty(): boolean;
        static empty(): $JadeFluidObject;
        getType(): $Fluid;
        static bucketVolume(): number;
        static blockVolume(): number;
        getComponents(): $DataComponentPatch;
        static isSameFluidSameComponents(arg0: $JadeFluidObject, arg1: $JadeFluidObject): boolean;
        getAmount(): number;
        static CODEC: $Codec<$JadeFluidObject>;
        get type(): $Fluid;
        get components(): $DataComponentPatch;
        get amount(): number;
    }
}
