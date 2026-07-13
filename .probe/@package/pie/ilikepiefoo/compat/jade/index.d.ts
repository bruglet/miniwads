import { $LevelAccessor } from "@package/net/minecraft/world/level";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $IElement$Align_, $IElementHelper, $IElement } from "@package/snownee/jade/api/ui";
import { $ItemView, $FluidView, $IClientExtensionProvider, $ProgressView, $EnergyView } from "@package/snownee/jade/api/view";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $IWailaPlugin, $IWailaClientRegistration, $Accessor, $IEntityComponentProvider, $AccessorClientHandler, $ITooltip, $BlockAccessor$Builder, $BlockAccessor, $EntityAccessor$Builder, $EntityAccessor, $IWailaCommonRegistration, $IBlockComponentProvider } from "@package/snownee/jade/api";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $EntityType_, $Entity } from "@package/net/minecraft/world/entity";
import { $ServerExtensionProviderBuilder, $ServerDataProviderBuilder, $EntityComponentProviderBuilder, $BlockComponentProviderBuilder, $ClientExtensionProviderBuilder } from "@package/pie/ilikepiefoo/compat/jade/builder";
import { $JadeBeforeTooltipCollectCallback_, $JadeBeforeRenderCallback_, $JadeAfterRenderCallback_, $JadeItemModNameCallback_, $JadeTooltipCollectedCallback_, $JadeRayTraceCallback_ } from "@package/snownee/jade/api/callback";
import { $List, $List_ } from "@package/java/util";
import { $EventGroup, $EventHandler, $EventGroupRegistry_, $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
import { $Consumer_, $Predicate_ } from "@package/java/util/function";
import { $BlockPos_ } from "@package/net/minecraft/core";
import { $Screen } from "@package/net/minecraft/client/gui/screens";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Block_ } from "@package/net/minecraft/world/level/block";
import { $Enum, $Record, $Class, $Object } from "@package/java/lang";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $CustomEnchantPower_ } from "@package/snownee/jade/api/platform";
export * as builder from "@package/pie/ilikepiefoo/compat/jade/builder";
export * as impl from "@package/pie/ilikepiefoo/compat/jade/impl";

declare module "@package/pie/ilikepiefoo/compat/jade" {
    export class $JadeEvents {
        static register(arg0: $EventGroupRegistry_): void;
        static ON_COMMON_REGISTRATION: $EventHandler;
        static GROUP: $EventGroup;
        static ON_CLIENT_REGISTRATION: $EventHandler;
    }
    export interface $JadeEvents {
    }
    export class $WailaClientRegistrationEventJS implements $KubeEvent {
        block(arg0: $ResourceLocation_, arg1: $Class<$Block_>): $BlockComponentProviderBuilder;
        energyStorage(arg0: $ResourceLocation_): $ClientExtensionProviderBuilder<$CompoundTag, $EnergyView>;
        blockAccessor(): $BlockAccessor$Builder;
        entityAccessor(): $EntityAccessor$Builder;
        addItemModNameCallback(arg0: $JadeItemModNameCallback_): void;
        addItemModNameCallback(arg0: number, arg1: $JadeItemModNameCallback_): void;
        addConfigListener(arg0: $ResourceLocation_, arg1: $Consumer_<$ResourceLocation>): void;
        registerBlockComponent(arg0: $IBlockComponentProvider, arg1: $Class<$Block_>): void;
        registerBlockIcon(arg0: $IBlockComponentProvider, arg1: $Class<$Block_>): void;
        registerFluidStorageClient(arg0: $IClientExtensionProvider<$CompoundTag_, $FluidView>): void;
        usePickedResult(arg0: $Block_): void;
        usePickedResult(arg0: $EntityType_<never>): void;
        isShowDetailsPressed(): boolean;
        addAfterRenderCallback(arg0: number, arg1: $JadeAfterRenderCallback_): void;
        addAfterRenderCallback(arg0: $JadeAfterRenderCallback_): void;
        isServerConnected(): boolean;
        setServerData(arg0: $CompoundTag_): void;
        registerItemStorageClient(arg0: $IClientExtensionProvider<$ItemStack_, $ItemView>): void;
        getBlockCamouflage(arg0: $LevelAccessor, arg1: $BlockPos_): $ItemStack;
        markAsClientFeature(arg0: $ResourceLocation_): void;
        registerAccessorHandler<T extends $Accessor<never>>(arg0: $Class<T>, arg1: $AccessorClientHandler<T>): void;
        registerCustomEnchantPower(arg0: $Block_, arg1: $CustomEnchantPower_): void;
        isClientFeature(arg0: $ResourceLocation_): boolean;
        registerEntityIcon(arg0: $IEntityComponentProvider, arg1: $Class<$Entity>): void;
        registerEntityComponent(arg0: $IEntityComponentProvider, arg1: $Class<$Entity>): void;
        registerProgressClient(arg0: $IClientExtensionProvider<$CompoundTag_, $ProgressView>): void;
        getAccessorHandler(arg0: $Class<$Accessor<never>>): $AccessorClientHandler<$Accessor<never>>;
        addRayTraceCallback(arg0: number, arg1: $JadeRayTraceCallback_): void;
        addRayTraceCallback(arg0: $JadeRayTraceCallback_): void;
        addBeforeRenderCallback(arg0: number, arg1: $JadeBeforeRenderCallback_): void;
        addBeforeRenderCallback(arg0: $JadeBeforeRenderCallback_): void;
        maybeLowVisionUser(): boolean;
        markAsServerFeature(arg0: $ResourceLocation_): void;
        createPluginConfigScreen(arg0: $Screen, arg1: string): $Screen;
        createPluginConfigScreen(arg0: $Screen, arg1: $Component_): $Screen;
        addTooltipCollectedCallback(arg0: number, arg1: $JadeTooltipCollectedCallback_): void;
        addTooltipCollectedCallback(arg0: $JadeTooltipCollectedCallback_): void;
        addBeforeTooltipCollectCallback(arg0: number, arg1: $JadeBeforeTooltipCollectCallback_): void;
        addBeforeTooltipCollectCallback(arg0: $JadeBeforeTooltipCollectCallback_): void;
        getServerData(): $CompoundTag;
        itemStorage(arg0: $ResourceLocation_): $ClientExtensionProviderBuilder<$ItemStack, $ItemView>;
        fluidStorage(arg0: $ResourceLocation_): $ClientExtensionProviderBuilder<$CompoundTag, $FluidView>;
        progress(arg0: $ResourceLocation_): $ClientExtensionProviderBuilder<$CompoundTag, $ProgressView>;
        registerEnergyStorageClient(arg0: $IClientExtensionProvider<$CompoundTag_, $EnergyView>): void;
        entity(arg0: $ResourceLocation_, arg1: $Class<$Entity>): $EntityComponentProviderBuilder;
        shouldPick(arg0: $Entity): boolean;
        shouldPick(arg0: $BlockState_): boolean;
        hideTarget(arg0: $EntityType_<never>): void;
        hideTarget(arg0: $Block_): void;
        shouldHide(arg0: $BlockState_): boolean;
        shouldHide(arg0: $Entity): boolean;
        addConfig<T extends $Enum<T>>(arg0: $ResourceLocation_, arg1: T): void;
        addConfig(arg0: $ResourceLocation_, arg1: boolean): void;
        addConfig(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: boolean): void;
        addConfig(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: boolean): void;
        addConfig(arg0: $ResourceLocation_, arg1: string, arg2: $Predicate_<string>): void;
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
        constructor(arg0: $IWailaClientRegistration);
        get showDetailsPressed(): boolean;
        get serverConnected(): boolean;
    }
    export class $AdditionalJadePlugin implements $IWailaPlugin {
        register(arg0: $IWailaCommonRegistration): void;
        registerClient(arg0: $IWailaClientRegistration): void;
        constructor();
    }
    export class $WailaCommonRegistrationEventJS implements $KubeEvent {
        energyStorage<T>(arg0: $ResourceLocation_, arg1: $Class<T>): $ServerExtensionProviderBuilder<T, $CompoundTag>;
        getRegistration(): $IWailaCommonRegistration;
        itemStorage<T>(arg0: $ResourceLocation_, arg1: $Class<T>): $ServerExtensionProviderBuilder<T, $ItemStack>;
        fluidStorage<T>(arg0: $ResourceLocation_, arg1: $Class<T>): $ServerExtensionProviderBuilder<T, $CompoundTag>;
        progress<T>(arg0: $ResourceLocation_, arg1: $Class<T>): $ServerExtensionProviderBuilder<T, $CompoundTag>;
        entityDataProvider(arg0: $ResourceLocation_, arg1: $Class<$Entity>): $ServerDataProviderBuilder<$EntityAccessor>;
        blockDataProvider(arg0: $ResourceLocation_, arg1: $Class<$BlockEntity>): $ServerDataProviderBuilder<$BlockAccessor>;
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
        constructor(arg0: $IWailaCommonRegistration);
        get registration(): $IWailaCommonRegistration;
    }
    export class $ITooltipWrapper extends $Record {
        remove(arg0: $ResourceLocation_): void;
        size(): number;
        get(arg0: number, arg1: $IElement$Align_): $List<$IElement>;
        get(arg0: $ResourceLocation_): $List<$IElement>;
        append(arg0: $Component_): void;
        append(arg0: $Component_, arg1: $ResourceLocation_): void;
        append(arg0: $IElement): void;
        append(arg0: number, arg1: $List_<$IElement>): void;
        append(arg0: number, arg1: $IElement): void;
        clear(): void;
        static of(arg0: $ITooltip): $ITooltipWrapper;
        isEmpty(): boolean;
        add(arg0: $Component_): void;
        add(arg0: number, arg1: $List_<$IElement>): void;
        add(arg0: $IElement): void;
        add(arg0: number, arg1: $IElement): void;
        add(arg0: number, arg1: $Component_, arg2: $ResourceLocation_): void;
        add(arg0: number, arg1: $Component_): void;
        add(arg0: $Component_, arg1: $ResourceLocation_): void;
        addAll(arg0: $List_<$Component_>): void;
        getMessage(): string;
        addElements(arg0: $List_<$IElement>): void;
        tooltip(): $ITooltip;
        getElementHelper(): $IElementHelper;
        constructor(tooltip: $ITooltip);
        get empty(): boolean;
        get message(): string;
        get elementHelper(): $IElementHelper;
    }
}
