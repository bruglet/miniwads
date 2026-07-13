import { $Explosion, $Level$ExplosionInteraction, $Level$ExplosionInteraction_, $Level, $ExplosionDamageCalculator, $Level_ } from "@package/net/minecraft/world/level";
import { $TagKey } from "@package/net/minecraft/tags";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Either } from "@package/com/mojang/datafixers/util";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Fireworks_ } from "@package/net/minecraft/world/item/component";
import { $EntityType_, $Entity, $LivingEntity } from "@package/net/minecraft/world/entity";
import { $ParticleOptions_, $ParticleOptions } from "@package/net/minecraft/core/particles";
import { $List, $Map_, $List_, $Map } from "@package/java/util";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
import { $EntityArrayList } from "@package/dev/latvian/mods/kubejs/player";
import { $LevelTickEvent$Post } from "@package/net/neoforged/neoforge/event/tick";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $SoundEvent } from "@package/net/minecraft/sounds";
import { $BlockPos, $Holder_, $Holder, $BlockPos_, $Direction_, $RegistryAccess, $Registry } from "@package/net/minecraft/core";
import { $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation_, $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Block_, $Block } from "@package/net/minecraft/world/level/block";
import { $BlockProviderKJS, $InventoryKJS } from "@package/dev/latvian/mods/kubejs/core";
import { $Record, $Object } from "@package/java/lang";
import { $Vec3 } from "@package/net/minecraft/world/phys";
import { $ExplosionEvent$Detonate, $LevelEvent$Unload, $ExplosionEvent$Start, $LevelEvent$Load } from "@package/net/neoforged/neoforge/event/level";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $DamageSource_, $DamageSource } from "@package/net/minecraft/world/damagesource";
export * as ruletest from "@package/dev/latvian/mods/kubejs/level/ruletest";

declare module "@package/dev/latvian/mods/kubejs/level" {
    export class $ExplosionKubeEvent$After extends $ExplosionKubeEvent {
        /**
         * Remove all blocks from the list of affected blocks.
         */
        removeAllAffectedBlocks(): void;
        /**
         * Remove a block from the list of affected blocks.
         */
        removeAffectedBlock(block: $LevelBlock): void;
        /**
         * Remove all knockback from all affected *players*.
         */
        removeKnockback(): void;
        /**
         * Remove an entity from the list of affected entities.
         */
        removeAffectedEntity(entity: $Entity): void;
        /**
         * Remove all entities from the list of affected entities.
         */
        removeAllAffectedEntities(): void;
        /**
         * Gets a list of all entities affected by the explosion.
         */
        getAffectedEntities(): $EntityArrayList;
        /**
         * Gets a list of all blocks affected by the explosion.
         */
        getAffectedBlocks(): $List<$LevelBlock>;
        constructor(level: $Level_, explosion: $Explosion, affectedEntities: $List_<$Entity>);
        get affectedEntities(): $EntityArrayList;
        get affectedBlocks(): $List<$LevelBlock>;
    }
    export class $WrappedSpawner extends $Record {
        static of(spawner: $Either<$BlockEntity, $Entity>): $WrappedSpawner;
        block(): $LevelBlock;
        isWorldgen(): boolean;
        entity(): $Entity;
        constructor(entity: $Entity, block: $LevelBlock);
        get worldgen(): boolean;
    }
    export class $KubeLevelEvent {
    }
    export interface $KubeLevelEvent extends $KubeEvent {
        getLevel(): $Level;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
    }
    /**
     * Values that may be interpreted as {@link $KubeLevelEvent}.
     */
    export type $KubeLevelEvent_ = (() => $Level_);
    export class $CachedLevelBlock implements $LevelBlock {
        clearCache(): void;
        getLevel(): $Level;
        getPos(): $BlockPos;
        setBlockState(state: $BlockState_, flags: number): void;
        getBlockState(): $BlockState;
        getEntity(): $BlockEntity;
        offset(f: $Direction_, d: number): $LevelBlock;
        offset(x: number, y: number, z: number): $LevelBlock;
        offset(f: $Direction_): $LevelBlock;
        set(block: $Block_, properties: $Map_<never, never>, flags: number): void;
        set(block: $Block_, properties: $Map_<never, never>): void;
        set(block: $Block_): void;
        getProperties(): $Map<string, string>;
        explode(properties: $ExplosionProperties_): $Explosion;
        getZ(): number;
        getX(): number;
        spawnFireworks(fireworks: $Fireworks_, lifetime: number): void;
        getEntityId(): string;
        popItemFromFace(item: $ItemStack_, dir: $Direction_): void;
        spawnLightning(effectOnly: boolean, player: $ServerPlayer): void;
        spawnLightning(effectOnly: boolean): void;
        spawnLightning(): void;
        mergeEntityData(tag: $CompoundTag_): void;
        getCanSeeSky(): boolean;
        setEntityData(tag: $CompoundTag_): void;
        toBlockStateString(): string;
        getBlockLight(): number;
        getSkyLight(): number;
        getPlayersInRadius(radius: number): $EntityArrayList;
        getPlayersInRadius(): $EntityArrayList;
        getDrops(entity: $Entity, heldItem: $ItemStack_): $List<$ItemStack>;
        getDrops(): $List<$ItemStack>;
        getCenterX(): number;
        getCenterZ(): number;
        getEntityData(): $CompoundTag;
        getBlock(): $Block;
        getDimensionKey(): $ResourceKey<$Level>;
        canSeeSkyFromBelowWater(): boolean;
        setBlockState(state: $BlockState_): void;
        getInventory(facing: $Direction_): $InventoryKJS;
        getInventory(): $InventoryKJS;
        getY(): number;
        getDimension(): $ResourceLocation;
        getItem(): $ItemStack;
        createEntity(type: $EntityType_<never>): $Entity;
        getCenterY(): number;
        getSouth(): $LevelBlock;
        getNorth(): $LevelBlock;
        getUp(): $LevelBlock;
        getEast(): $LevelBlock;
        getLight(): number;
        popItem(item: $ItemStack_): void;
        getWest(): $LevelBlock;
        getBiomeId(): $ResourceLocation;
        getDown(): $LevelBlock;
        getId(): string;
        getTypeData(): $Map<string, $Object>;
        getRegistryId(): $ResourceKey<$Registry<$Block>>;
        getRegistry(): $Registry<$Block>;
        asHolder(): $Holder<$Block>;
        getKey(): $ResourceKey<$Block>;
        getMod(): string;
        hasTag(tag: $ResourceLocation_): boolean;
        specialEquals(o: $Object, shallow: boolean): boolean;
        getTagKeys(): $List<$TagKey<$Block>>;
        getIdLocation(): $ResourceLocation;
        getTags(): $List<$ResourceLocation>;
        minecraftLevel: $Level;
        constructor(w: $Level_, p: $BlockPos_);
        get level(): $Level;
        get pos(): $BlockPos;
        get entity(): $BlockEntity;
        get properties(): $Map<string, string>;
        get z(): number;
        get x(): number;
        get entityId(): string;
        get canSeeSky(): boolean;
        get blockLight(): number;
        get skyLight(): number;
        get centerX(): number;
        get centerZ(): number;
        get block(): $Block;
        get dimensionKey(): $ResourceKey<$Level>;
        get y(): number;
        get dimension(): $ResourceLocation;
        get item(): $ItemStack;
        get centerY(): number;
        get south(): $LevelBlock;
        get north(): $LevelBlock;
        get up(): $LevelBlock;
        get east(): $LevelBlock;
        get light(): number;
        get west(): $LevelBlock;
        get biomeId(): $ResourceLocation;
        get down(): $LevelBlock;
        get id(): string;
        get typeData(): $Map<string, $Object>;
        get registryId(): $ResourceKey<$Registry<$Block>>;
        get registry(): $Registry<$Block>;
        get key(): $ResourceKey<$Block>;
        get mod(): string;
        get tagKeys(): $List<$TagKey<$Block>>;
        get idLocation(): $ResourceLocation;
        get tags(): $List<$ResourceLocation>;
    }
    export class $ExplosionProperties extends $Record {
        mode(): $Level$ExplosionInteraction;
        source(): $Entity;
        explode(level: $Level_, x: number, y: number, z: number): $Explosion;
        causesFire(): (boolean) | undefined;
        damageSource(): $DamageSource;
        particles(): (boolean) | undefined;
        damageCalculator(): $ExplosionDamageCalculator;
        explosionSound(): $Holder<$SoundEvent>;
        smallParticles(): $ParticleOptions;
        largeParticles(): $ParticleOptions;
        strength(): (number) | undefined;
        constructor(source: $Entity | null, damageSource: $DamageSource_ | null, damageCalculator: $ExplosionDamageCalculator | null, strength: (number) | undefined, causesFire: (boolean) | undefined, mode: $Level$ExplosionInteraction_ | null, particles: (boolean) | undefined, smallParticles: $ParticleOptions_ | null, largeParticles: $ParticleOptions_ | null, explosionSound: $Holder_<$SoundEvent> | null);
    }
    export class $SimpleLevelKubeEvent implements $KubeLevelEvent {
        getLevel(): $Level;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        constructor(l: $Level_);
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
    }
    export class $KubeJSWorldEventHandler {
        static serverTickEvent(event: $LevelTickEvent$Post): void;
        static serverLevelLoad(event: $LevelEvent$Load): void;
        static serverLevelUnload(event: $LevelEvent$Unload): void;
        static preExplosion(event: $ExplosionEvent$Start): void;
        static detonateExplosion(event: $ExplosionEvent$Detonate): void;
        constructor();
    }
    export class $LevelBlock {
    }
    export interface $LevelBlock extends $BlockProviderKJS {
        offset(f: $Direction_, d: number): $LevelBlock;
        offset(x: number, y: number, z: number): $LevelBlock;
        offset(f: $Direction_): $LevelBlock;
        set(block: $Block_, properties: $Map_<never, never>, flags: number): void;
        set(block: $Block_, properties: $Map_<never, never>): void;
        set(block: $Block_): void;
        getProperties(): $Map<string, string>;
        getLevel(): $Level;
        explode(properties: $ExplosionProperties_): $Explosion;
        getZ(): number;
        getX(): number;
        spawnFireworks(fireworks: $Fireworks_, lifetime: number): void;
        getEntityId(): string;
        popItemFromFace(item: $ItemStack_, dir: $Direction_): void;
        spawnLightning(effectOnly: boolean, player: $ServerPlayer): void;
        spawnLightning(effectOnly: boolean): void;
        spawnLightning(): void;
        mergeEntityData(tag: $CompoundTag_): void;
        getCanSeeSky(): boolean;
        setEntityData(tag: $CompoundTag_): void;
        toBlockStateString(): string;
        getBlockLight(): number;
        getSkyLight(): number;
        getPlayersInRadius(radius: number): $EntityArrayList;
        getPlayersInRadius(): $EntityArrayList;
        getPos(): $BlockPos;
        getDrops(entity: $Entity, heldItem: $ItemStack_): $List<$ItemStack>;
        getDrops(): $List<$ItemStack>;
        getCenterX(): number;
        getCenterZ(): number;
        getEntityData(): $CompoundTag;
        getBlock(): $Block;
        getDimensionKey(): $ResourceKey<$Level>;
        canSeeSkyFromBelowWater(): boolean;
        setBlockState(state: $BlockState_, flags: number): void;
        setBlockState(state: $BlockState_): void;
        getBlockState(): $BlockState;
        getInventory(facing: $Direction_): $InventoryKJS;
        getInventory(): $InventoryKJS;
        getY(): number;
        getEntity(): $BlockEntity;
        getDimension(): $ResourceLocation;
        getItem(): $ItemStack;
        createEntity(type: $EntityType_<never>): $Entity;
        getCenterY(): number;
        getSouth(): $LevelBlock;
        getNorth(): $LevelBlock;
        getUp(): $LevelBlock;
        getEast(): $LevelBlock;
        getLight(): number;
        popItem(item: $ItemStack_): void;
        getWest(): $LevelBlock;
        getBiomeId(): $ResourceLocation;
        getDown(): $LevelBlock;
        get properties(): $Map<string, string>;
        get level(): $Level;
        get z(): number;
        get x(): number;
        get entityId(): string;
        get canSeeSky(): boolean;
        get blockLight(): number;
        get skyLight(): number;
        get pos(): $BlockPos;
        get centerX(): number;
        get centerZ(): number;
        get block(): $Block;
        get dimensionKey(): $ResourceKey<$Level>;
        get y(): number;
        get entity(): $BlockEntity;
        get dimension(): $ResourceLocation;
        get item(): $ItemStack;
        get centerY(): number;
        get south(): $LevelBlock;
        get north(): $LevelBlock;
        get up(): $LevelBlock;
        get east(): $LevelBlock;
        get light(): number;
        get west(): $LevelBlock;
        get biomeId(): $ResourceLocation;
        get down(): $LevelBlock;
    }
    export class $ExplosionKubeEvent$Before extends $ExplosionKubeEvent {
        /**
         * Returns the size of the explosion.
         */
        getSize(): number;
        /**
         * Sets the size of the explosion.
         */
        setSize(s: number): void;
        constructor(level: $Level_, explosion: $Explosion);
    }
    export class $ExplosionKubeEvent implements $KubeLevelEvent {
        getLevel(): $Level;
        getPosition(): $Vec3;
        getZ(): number;
        getX(): number;
        getExploder(): $LivingEntity;
        getBlock(): $LevelBlock;
        getY(): number;
        getServer(): $MinecraftServer;
        getRegistries(): $RegistryAccess;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        constructor(level: $Level_, explosion: $Explosion);
        get level(): $Level;
        get position(): $Vec3;
        get z(): number;
        get x(): number;
        get exploder(): $LivingEntity;
        get block(): $LevelBlock;
        get y(): number;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
    }
}
