import { $MixinEnvironment, $MixinEnvironment$Phase } from "@package/org/spongepowered/asm/mixin";
import { $ClassNode } from "@package/org/objectweb/asm/tree";
import { $Set_, $Set, $List } from "@package/java/util";

declare module "@package/org/spongepowered/asm/mixin/extensibility" {
    export class $IEnvironmentTokenProvider {
        static DEFAULT_PRIORITY: number;
    }
    export interface $IEnvironmentTokenProvider {
        getPriority(): number;
        getToken(arg0: string, arg1: $MixinEnvironment): number;
        get priority(): number;
    }
    export class $IMixinConfigPlugin {
    }
    export interface $IMixinConfigPlugin {
        shouldApplyMixin(arg0: string, arg1: string): boolean;
        acceptTargets(arg0: $Set_<string>, arg1: $Set_<string>): void;
        preApply(arg0: string, arg1: $ClassNode, arg2: string, arg3: $IMixinInfo): void;
        postApply(arg0: string, arg1: $ClassNode, arg2: string, arg3: $IMixinInfo): void;
        getMixins(): $List<string>;
        onLoad(arg0: string): void;
        getRefMapperConfig(): string;
        get mixins(): $List<string>;
        get refMapperConfig(): string;
    }
    export class $IMixinInfo {
    }
    export interface $IMixinInfo {
        getName(): string;
        getPriority(): number;
        getClassName(): string;
        getClassBytes(): number[];
        getPhase(): $MixinEnvironment$Phase;
        getConfig(): $IMixinConfig;
        getClassNode(arg0: number): $ClassNode;
        getTargetClasses(): $List<string>;
        getClassRef(): string;
        isDetachedSuper(): boolean;
        get name(): string;
        get priority(): number;
        get className(): string;
        get classBytes(): number[];
        get phase(): $MixinEnvironment$Phase;
        get config(): $IMixinConfig;
        get targetClasses(): $List<string>;
        get classRef(): string;
        get detachedSuper(): boolean;
    }
    export class $IRemapper {
    }
    export interface $IRemapper {
        map(arg0: string): string;
        unmap(arg0: string): string;
        unmapDesc(arg0: string): string;
        mapDesc(arg0: string): string;
        mapFieldName(arg0: string, arg1: string, arg2: string): string;
        mapMethodName(arg0: string, arg1: string, arg2: string): string;
    }
    export class $IMixinConfigSource {
    }
    export interface $IMixinConfigSource {
        getId(): string;
        getDescription(): string;
        get id(): string;
        get description(): string;
    }
    export class $IMixinConfig {
        static DEFAULT_PRIORITY: number;
    }
    export interface $IMixinConfig {
        getName(): string;
        getPriority(): number;
        decorate<V>(arg0: string, arg1: V): void;
        getSource(): $IMixinConfigSource;
        getEnvironment(): $MixinEnvironment;
        getPlugin(): $IMixinConfigPlugin;
        isRequired(): boolean;
        getTargets(): $Set<string>;
        getCleanSourceId(): string;
        hasDecoration(arg0: string): boolean;
        getDecoration<V>(arg0: string): V;
        getMixinPackage(): string;
        get name(): string;
        get priority(): number;
        get source(): $IMixinConfigSource;
        get environment(): $MixinEnvironment;
        get plugin(): $IMixinConfigPlugin;
        get required(): boolean;
        get targets(): $Set<string>;
        get cleanSourceId(): string;
        get mixinPackage(): string;
    }
}
