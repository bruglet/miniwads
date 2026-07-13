import { $Level } from "@package/net/minecraft/world/level";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $LivingEntity, $Entity } from "@package/net/minecraft/world/entity";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Map } from "@package/java/util";
import { $KubePlayerEvent } from "@package/dev/latvian/mods/kubejs/player";
import { $EventGroup, $TargetedEventHandler, $EventHandler, $KubeEvent, $EventGroupRegistry_ } from "@package/dev/latvian/mods/kubejs/event";
import { $KubeEntityEvent } from "@package/dev/latvian/mods/kubejs/entity";
import { $Animal } from "@package/net/minecraft/world/entity/animal";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $ResourceKey_, $ResourceKey } from "@package/net/minecraft/resources";
import { $Method } from "@package/java/lang/reflect";
import { $Logger } from "@package/org/apache/logging/log4j";
import { $Object } from "@package/java/lang";
export * as custom from "@package/pie/ilikepiefoo/events/custom";

declare module "@package/pie/ilikepiefoo/events" {
    export class $EntityTameEventJS implements $KubePlayerEvent {
        static of(arg0: $Animal, arg1: $Player): $EntityTameEventJS;
        getAnimal(): $Entity;
        getEntity(): $Player;
        getPlayer(): $Player;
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
        constructor(arg0: $Animal, arg1: $Player);
        get animal(): $Entity;
        get entity(): $Player;
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
    }
    export class $PlayerChangeDimensionEventJS implements $KubePlayerEvent {
        static of(arg0: $ServerPlayer, arg1: $ResourceKey_<$Level>, arg2: $ResourceKey_<$Level>): $PlayerChangeDimensionEventJS;
        getOldLevel(): $Level;
        getNewLevel(): $Level;
        getNewWorldKey(): $ResourceKey<$Level>;
        getOldWorldKey(): $ResourceKey<$Level>;
        getPlayer(): $Player;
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
        getEntity(): $LivingEntity;
        constructor(arg0: $ServerPlayer, arg1: $ResourceKey_<$Level>, arg2: $ResourceKey_<$Level>);
        get oldLevel(): $Level;
        get newLevel(): $Level;
        get newWorldKey(): $ResourceKey<$Level>;
        get oldWorldKey(): $ResourceKey<$Level>;
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $LivingEntity;
    }
    export class $PlayerCloneEventJS implements $KubePlayerEvent {
        static of(arg0: $ServerPlayer, arg1: $ServerPlayer, arg2: boolean): $PlayerCloneEventJS;
        getOldPlayer(): $Player;
        getNewPlayer(): $Player;
        causedByPortal(): boolean;
        returningFromEnd(): boolean;
        causedByDeath(): boolean;
        leavingEnd(): boolean;
        getPlayer(): $Player;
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
        getEntity(): $LivingEntity;
        constructor(arg0: $ServerPlayer, arg1: $ServerPlayer, arg2: boolean);
        get oldPlayer(): $Player;
        get newPlayer(): $Player;
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $LivingEntity;
    }
    export class $ProxyEventJS implements $KubeEvent {
        getReturnType(): string;
        getGenericReturnType(): string;
        getParameters(): $Map<string, $Object>;
        getMethodName(): string;
        getResult(): $Object;
        setResult(arg0: $Object): void;
        hasResult(): boolean;
        getArgs(): $Object[];
        getResultOptional(): (never) | undefined;
        isResultRequired(): boolean;
        getArg(arg0: number): $Object;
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
        static LOG: $Logger;
        constructor(arg0: $Method, arg1: $Object[]);
        get returnType(): string;
        get genericReturnType(): string;
        get parameters(): $Map<string, $Object>;
        get methodName(): string;
        get args(): $Object[];
        get resultOptional(): (never) | undefined;
        get resultRequired(): boolean;
    }
    export class $AdditionalEvents {
        static register(arg0: $EventGroupRegistry_): void;
        static ARCH_STARTUP_EVENT_HANDLER: $TargetedEventHandler<string>;
        static ARCH_SERVER_EVENT_HANDLER: $TargetedEventHandler<string>;
        static ARCH_EVENT_REGISTER: $EventHandler;
        static GROUP: $EventGroup;
        static ARCH_EVENTS: $EventGroup;
        static ENTITY_ENTER_CHUNK: $EventHandler;
        static PLAYER_CLONE: $EventHandler;
        static ARCH_CLIENT_EVENT_HANDLER: $TargetedEventHandler<string>;
        static PLAYER_RESPAWN: $EventHandler;
        static ENTITY_TAME: $EventHandler;
        static PLAYER_CHANGE_DIMENSION: $EventHandler;
    }
    export interface $AdditionalEvents {
    }
    export class $EntityEnterChunkEventJS implements $KubeEntityEvent {
        static of(arg0: $Entity, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): $EntityEnterChunkEventJS;
        getChunkX(): number;
        getChunkZ(): number;
        getPrevY(): number;
        getPrevZ(): number;
        getPrevX(): number;
        getEntity(): $Entity;
        getChunkY(): number;
        getLevel(): $Level;
        getPlayer(): $Player;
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
        constructor(arg0: $Entity, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number);
        get chunkX(): number;
        get chunkZ(): number;
        get prevY(): number;
        get prevZ(): number;
        get prevX(): number;
        get entity(): $Entity;
        get chunkY(): number;
        get level(): $Level;
        get player(): $Player;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
    }
    export class $PlayerRespawnEventJS implements $KubePlayerEvent {
        static of(arg0: $ServerPlayer, arg1: boolean): $PlayerRespawnEventJS;
        causedByPortal(): boolean;
        returningFromEnd(): boolean;
        causedByDeath(): boolean;
        leavingEnd(): boolean;
        getPlayer(): $Player;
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
        getEntity(): $LivingEntity;
        constructor(arg0: $ServerPlayer, arg1: boolean);
        get player(): $Player;
        get level(): $Level;
        get server(): $MinecraftServer;
        get registries(): $RegistryAccess;
        get entity(): $LivingEntity;
    }
}
