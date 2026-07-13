import { $ChunkPos, $Level_ } from "@package/net/minecraft/world/level";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $WorldBorderExtension } from "@package/dev/ryanhcode/sable/mixinterface/world_border";
import { $DynamicLike } from "@package/com/mojang/serialization";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $Enum } from "@package/java/lang";
import { $Vec3_, $AABB_ } from "@package/net/minecraft/world/phys";

declare module "@package/net/minecraft/world/level/border" {
    export class $BorderChangeListener$DelegateBorderChangeListener implements $BorderChangeListener {
        onBorderCenterSet(border: $WorldBorder, x: number, arg2: number): void;
        onBorderSizeSet(border: $WorldBorder, newAmount: number): void;
        onBorderSizeLerping(border: $WorldBorder, oldSize: number, arg2: number, newSize: number): void;
        onBorderSetDamagePerBlock(border: $WorldBorder, newAmount: number): void;
        onBorderSetWarningTime(border: $WorldBorder, newDistance: number): void;
        onBorderSetWarningBlocks(border: $WorldBorder, newDistance: number): void;
        onBorderSetDamageSafeZOne(border: $WorldBorder, newAmount: number): void;
        constructor(worldBorder: $WorldBorder);
    }
    export class $WorldBorder$MovingBorderExtent implements $WorldBorder$BorderExtent {
    }
    export class $BorderStatus extends $Enum<$BorderStatus> {
        static values(): $BorderStatus[];
        static valueOf(arg0: string): $BorderStatus;
        /**
         * Retrieves the color that the border should be, while in this state.
         */
        getColor(): number;
        static GROWING: $BorderStatus;
        static SHRINKING: $BorderStatus;
        static STATIONARY: $BorderStatus;
        get color(): number;
    }
    /**
     * Values that may be interpreted as {@link $BorderStatus}.
     */
    export type $BorderStatus_ = "growing" | "shrinking" | "stationary";
    export class $BorderChangeListener {
    }
    export interface $BorderChangeListener {
        onBorderCenterSet(border: $WorldBorder, x: number, arg2: number): void;
        onBorderSizeSet(border: $WorldBorder, damagePerBlock: number): void;
        onBorderSizeLerping(border: $WorldBorder, oldSize: number, arg2: number, newSize: number): void;
        onBorderSetDamagePerBlock(border: $WorldBorder, damagePerBlock: number): void;
        onBorderSetWarningTime(border: $WorldBorder, warningBlocks: number): void;
        onBorderSetWarningBlocks(border: $WorldBorder, warningBlocks: number): void;
        onBorderSetDamageSafeZOne(border: $WorldBorder, damagePerBlock: number): void;
    }
    export class $WorldBorder$StaticBorderExtent implements $WorldBorder$BorderExtent {
    }
    export class $WorldBorder$Settings {
        write(nbt: $CompoundTag_): void;
        getSize(): number;
        static read(dynamic: $DynamicLike<never>, defaultValue: $WorldBorder$Settings): $WorldBorder$Settings;
        getSizeLerpTime(): number;
        getWarningBlocks(): number;
        getSizeLerpTarget(): number;
        getSafeZone(): number;
        getWarningTime(): number;
        getCenterX(): number;
        getCenterZ(): number;
        getDamagePerBlock(): number;
        get size(): number;
        get sizeLerpTime(): number;
        get warningBlocks(): number;
        get sizeLerpTarget(): number;
        get safeZone(): number;
        get warningTime(): number;
        get centerX(): number;
        get centerZ(): number;
        get damagePerBlock(): number;
    }
    export class $WorldBorder$BorderExtent {
    }
    export interface $WorldBorder$BorderExtent {
    }
    export class $WorldBorder implements $WorldBorderExtension {
        getSize(): number;
        tick(): void;
        setSize(damagePerBlock: number): void;
        getLerpRemainingTime(): number;
        getLerpTarget(): number;
        lerpSizeBetween(oldSize: number, arg1: number, newSize: number): void;
        setWarningBlocks(size: number): void;
        getAbsoluteMaxSize(): number;
        createSettings(): $WorldBorder$Settings;
        setDamageSafeZone(damagePerBlock: number): void;
        setWarningTime(size: number): void;
        applySettings(serializer: $WorldBorder$Settings): void;
        setDamagePerBlock(damagePerBlock: number): void;
        getWarningBlocks(): number;
        getLerpSpeed(): number;
        getWarningTime(): number;
        handler$zmf000$sable$isWithinBounds(arg0: number, arg1: number, arg2: number, arg3: $CallbackInfoReturnable<any>): void;
        handler$zmf000$sable$isInsideCloseToBorder(arg0: $Entity, arg1: $AABB_, arg2: $CallbackInfoReturnable<any>): void;
        getCenterX(): number;
        getCenterZ(): number;
        getDistanceToBorder(entity: $Entity): number;
        getDistanceToBorder(x: number, arg1: number): number;
        getDamagePerBlock(): number;
        getDamageSafeZone(): number;
        isInsideCloseToBorder(entity: $Entity, bounds: $AABB_): boolean;
        getCollisionShape(): $VoxelShape;
        sable$setLevel(arg0: $Level_): void;
        setAbsoluteMaxSize(size: number): void;
        isWithinBounds(pos: $BlockPos_): boolean;
        isWithinBounds(pos: $Vec3_): boolean;
        isWithinBounds(box: $AABB_): boolean;
        isWithinBounds(chunkPos: $ChunkPos): boolean;
        isWithinBounds(x: number, arg1: number): boolean;
        isWithinBounds(x: number, arg1: number, z: number): boolean;
        clampToBounds(pos: $BlockPos_): $BlockPos;
        clampToBounds(pos: $Vec3_): $BlockPos;
        clampToBounds(x: number, arg1: number, y: number): $BlockPos;
        getMinX(): number;
        getStatus(): $BorderStatus;
        addListener(listener: $BorderChangeListener): void;
        removeListener(listener: $BorderChangeListener): void;
        getMaxZ(): number;
        setCenter(x: number, arg1: number): void;
        getMinZ(): number;
        getMaxX(): number;
        static DEFAULT_SETTINGS: $WorldBorder$Settings;
        static MAX_SIZE: number;
        static MAX_CENTER_COORDINATE: number;
        constructor();
        get lerpRemainingTime(): number;
        get lerpTarget(): number;
        get lerpSpeed(): number;
        get centerX(): number;
        get centerZ(): number;
        get collisionShape(): $VoxelShape;
        get minX(): number;
        get status(): $BorderStatus;
        get maxZ(): number;
        get minZ(): number;
        get maxX(): number;
    }
}
