import { $Colorc } from "@package/foundry/veil/api/client/color";
import { $MultiBufferSource_, $RenderType } from "@package/net/minecraft/client/renderer";
import { $Codec } from "@package/com/mojang/serialization";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $MolangEnvironment } from "@package/gg/moonflower/molangcompiler/api";
import { $Camera } from "@package/net/minecraft/client";
import { $Iterator, $List, $List_ } from "@package/java/util";
import { $RandomSource } from "@package/net/minecraft/util";
import { $ClientLevel } from "@package/net/minecraft/client/multiplayer";
import { $BlockPos } from "@package/net/minecraft/core";
import { $TickTaskScheduler } from "@package/foundry/veil/api";
import { $MatrixStack } from "@package/foundry/veil/api/client/render";
import { $Trail } from "@package/foundry/veil/api/quasar/fx";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $CodeModule_ } from "@package/foundry/veil/api/quasar/data/module";
import { $VertexConsumer } from "@package/com/mojang/blaze3d/vertex";
import { $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";
import { $Record } from "@package/java/lang";
import { $AABB, $Vec3_ } from "@package/net/minecraft/world/phys";
import { $QuasarParticleData_, $QuasarParticleData, $ParticleSettings, $ParticleSettings_, $EmitterShapeSettings, $ParticleEmitterData, $EmitterShapeSettings_ } from "@package/foundry/veil/api/quasar/data";
import { $Vector4fc, $Vector3dc, $Vector3d, $Vector3f, $Vector4f, $Vector3fc } from "@package/org/joml";
import { $ForceParticleModule, $ParticleModule, $CollisionParticleModule, $UpdateParticleModule, $InitParticleModule, $RenderParticleModule } from "@package/foundry/veil/api/quasar/emitters/module";

declare module "@package/foundry/veil/api/quasar/particle" {
    export class $RenderStyle {
        static CODEC: $Codec<$RenderStyle>;
    }
    export interface $RenderStyle {
        clear(): void;
        setup(arg0: number): boolean;
        getRenderType(arg0: $QuasarParticle, arg1: $RenderData): $RenderType;
        render(arg0: $MatrixStack, arg1: $QuasarParticle, arg2: $RenderData, arg3: $Vector3fc, arg4: $VertexConsumer, arg5: number, arg6: number): void;
        set up(value: number);
    }
    /**
     * Values that may be interpreted as {@link $RenderStyle}.
     */
    export type $RenderStyle_ = RegistryTypes.VeilQuasarRenderStyle | ((arg0: $MatrixStack, arg1: $QuasarParticle, arg2: $RenderData, arg3: $Vector3fc, arg4: $VertexConsumer, arg5: number, arg6: number) => void);
    export class $RenderData {
        tick(arg0: $QuasarParticle, arg1: number): void;
        setColor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        setColor(arg0: $Vector4fc): void;
        setColor(arg0: $Colorc): void;
        getRenderType(): $RenderType;
        getRenderRadius(): number;
        getAtlasSprite(): $TextureAtlasSprite;
        getRenderAge(): number;
        getSpriteData(): $SpriteData;
        getPackedLight(): number;
        getAgePercent(): number;
        getRenderRotation(): $Vector3fc;
        markDirty(): void;
        setAlpha(arg0: number): void;
        setAtlasSprite(arg0: $TextureAtlasSprite): void;
        setFixedPackedLight(arg0: number): void;
        getRed(): number;
        getGreen(): number;
        getBlue(): number;
        getAlpha(): number;
        getFixedPackedLight(): number;
        setSpriteData(arg0: $SpriteData_): void;
        setRed(arg0: number): void;
        setBlue(arg0: number): void;
        setGreen(arg0: number): void;
        renderTrails(arg0: $MatrixStack, arg1: $MultiBufferSource_, arg2: $Vec3_, arg3: number): void;
        getTrails(): $List<$Trail>;
        isAdditive(): boolean;
        render(arg0: $QuasarParticle, arg1: number): void;
        getRenderPosition(): $Vector3dc;
        setAdditive(arg0: boolean): void;
        /**
         * @deprecated
         */
        static BLANK: $ResourceLocation;
        agePercent: number;
        renderAge: number;
        constructor(arg0: $QuasarParticle, arg1: $QuasarParticleData_);
        get renderType(): $RenderType;
        get renderRadius(): number;
        get packedLight(): number;
        get renderRotation(): $Vector3fc;
        get trails(): $List<$Trail>;
        get renderPosition(): $Vector3dc;
    }
    export interface $RenderStyle extends RegistryMarked<RegistryTypes.VeilQuasarRenderStyleTag, RegistryTypes.VeilQuasarRenderStyle> {}
    export class $ParticleModuleSet {
        copy(): $ParticleModuleSet;
        static builder(): $ParticleModuleSet$Builder;
        getAllModules(): $ParticleModule[];
        updateEnabled(): void;
        getUpdateModules(): $UpdateParticleModule[];
        getForceModules(): $ForceParticleModule[];
        getCollisionModules(): $CollisionParticleModule[];
        getInitModules(): $InitParticleModule[];
        getEnabledRenderModulesArray(): $RenderParticleModule[];
        getEnabledRenderModuleCount(): number;
        getEnabledRenderModules(): $Iterator<$RenderParticleModule>;
        getRenderModules(): $RenderParticleModule[];
        get allModules(): $ParticleModule[];
        get updateModules(): $UpdateParticleModule[];
        get forceModules(): $ForceParticleModule[];
        get collisionModules(): $CollisionParticleModule[];
        get initModules(): $InitParticleModule[];
        get enabledRenderModulesArray(): $RenderParticleModule[];
        get enabledRenderModuleCount(): number;
        get enabledRenderModules(): $Iterator<$RenderParticleModule>;
        get renderModules(): $RenderParticleModule[];
    }
    export class $ParticleModuleSet$Builder {
        build(): $ParticleModuleSet;
        addModule(arg0: $ParticleModule): void;
        constructor();
    }
    export class $QuasarParticle {
        remove(): void;
        init(): void;
        tick(): void;
        getLevel(): $ClientLevel;
        getPosition(): $Vector3d;
        getData(): $QuasarParticleData;
        getModules(): $ParticleModuleSet;
        getRadius(): number;
        setRadius(arg0: number): void;
        isRemoved(): boolean;
        getRotation(): $Vector3f;
        getRandomSource(): $RandomSource;
        onRemove(): void;
        getBlockStateInOrUnder(): $BlockState;
        vectorToRotation(arg0: number, arg1: number, arg2: number): void;
        setAge(arg0: number): void;
        getVelocity(): $Vector3d;
        getBlockPosition(): $BlockPos;
        getRenderData(): $RenderData;
        getBoundingBox(): $AABB;
        getEnvironment(): $MolangEnvironment;
        getSettings(): $ParticleSettings;
        getLifetime(): number;
        getEmitter(): $ParticleEmitter;
        getAge(): number;
        getScheduler(): $TickTaskScheduler;
        render(arg0: number): void;
        constructor(arg0: $ClientLevel, arg1: $RandomSource, arg2: $TickTaskScheduler, arg3: $QuasarParticleData_, arg4: $ParticleModuleSet, arg5: $ParticleSettings_, arg6: $ParticleEmitter);
        get level(): $ClientLevel;
        get position(): $Vector3d;
        get data(): $QuasarParticleData;
        get modules(): $ParticleModuleSet;
        get removed(): boolean;
        get rotation(): $Vector3f;
        get randomSource(): $RandomSource;
        get blockStateInOrUnder(): $BlockState;
        get velocity(): $Vector3d;
        get blockPosition(): $BlockPos;
        get renderData(): $RenderData;
        get boundingBox(): $AABB;
        get environment(): $MolangEnvironment;
        get settings(): $ParticleSettings;
        get lifetime(): number;
        get emitter(): $ParticleEmitter;
        get scheduler(): $TickTaskScheduler;
    }
    export class $ParticleEmitter {
        remove(): void;
        reset(): void;
        trim(arg0: number): number;
        getCount(): number;
        isLoop(): boolean;
        getPosition(): $Vector3d;
        getData(): $ParticleEmitterData;
        setCount(arg0: number): void;
        setPosition(arg0: $Vec3_): void;
        setPosition(arg0: $Vector3dc): void;
        setPosition(arg0: number, arg1: number, arg2: number): void;
        isRemoved(): boolean;
        setLoop(arg0: boolean): void;
        setAttachedEntity(arg0: $Entity): void;
        setForceSpawn(arg0: boolean): void;
        getEmitterShapeSettings(): $List<$EmitterShapeSettings>;
        getParticleData(): $QuasarParticleData;
        getMaxLifetime(): number;
        isForceSpawn(): boolean;
        setParticleData(arg0: $QuasarParticleData_): void;
        setMaxParticles(arg0: number): void;
        setParticleSettings(arg0: $ParticleSettings_): void;
        setMaxLifetime(arg0: number): void;
        setEmitterShapeSettings(arg0: $List_<$EmitterShapeSettings_>): void;
        getParticleSettings(): $ParticleSettings;
        static clearErrors(): void;
        getAttachedEntity(): $Entity;
        getMaxParticles(): number;
        addCodeModule(arg0: $CodeModule_): void;
        getRegistryName(): $ResourceLocation;
        render(arg0: $MatrixStack, arg1: $MultiBufferSource_, arg2: $Camera, arg3: number): void;
        getParticleCount(): number;
        getRate(): number;
        setRate(arg0: number): void;
        get data(): $ParticleEmitterData;
        get removed(): boolean;
        get registryName(): $ResourceLocation;
        get particleCount(): number;
    }
    export class $SpriteData extends $Record {
        v(arg0: number, arg1: number, arg2: number): number;
        u(arg0: number, arg1: number, arg2: number): number;
        frameHeight(): number;
        stretchToLifetime(): boolean;
        sprite(): $ResourceLocation;
        frameTime(): number;
        frameWidth(): number;
        frameCount(): number;
        uv(arg0: number, arg1: number, arg2: $Vector4f): $Vector4f;
        static CODEC: $Codec<$SpriteData>;
        constructor(sprite: $ResourceLocation_, frameCount: number, frameTime: number, frameWidth: number, frameHeight: number, stretchToLifetime: boolean);
    }
}
