import { $IElement } from "@package/snownee/jade/api/ui";
import { $IServerExtensionProvider, $IClientExtensionProvider, $ClientViewGroup, $ViewGroup } from "@package/snownee/jade/api/view";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $BlockAccessor, $Accessor, $IEntityComponentProvider, $IServerDataProvider, $EntityAccessor, $IJadeProvider, $IBlockComponentProvider, $ITooltip, $IToggleableProvider } from "@package/snownee/jade/api";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $ToggleableProviderBuilder, $ServerExtensionProviderBuilder, $EntityComponentProviderBuilder, $BlockComponentProviderBuilder, $ServerDataProviderBuilder, $ClientExtensionProviderBuilder, $JadeProviderBuilder } from "@package/pie/ilikepiefoo/compat/jade/builder";
import { $List, $List_ } from "@package/java/util";
import { $IPluginConfig } from "@package/snownee/jade/api/config";

declare module "@package/pie/ilikepiefoo/compat/jade/impl" {
    export class $CustomServerExtensionProvider<IN, OUT> extends $CustomJadeProvider<$ServerExtensionProviderBuilder<IN, OUT>> implements $IServerExtensionProvider<OUT> {
        getGroups(arg0: $Accessor<never>): $List<$ViewGroup<OUT>>;
        shouldRequestData(arg0: $Accessor<never>): boolean;
        constructor(arg0: $ServerExtensionProviderBuilder<IN, OUT>);
    }
    export class $CustomClientExtensionProvider<IN, OUT> extends $CustomJadeProvider<$ClientExtensionProviderBuilder<IN, OUT>> implements $IClientExtensionProvider<IN, OUT> {
        getClientGroups(arg0: $Accessor<never>, arg1: $List_<$ViewGroup<IN>>): $List<$ClientViewGroup<OUT>>;
        constructor(arg0: $ClientExtensionProviderBuilder<IN, OUT>);
    }
    export class $CustomEntityComponentProvider extends $CustomToggleableProviderBuilder<$EntityComponentProviderBuilder> implements $IEntityComponentProvider {
        appendTooltip(arg0: $ITooltip, arg1: $EntityAccessor, arg2: $IPluginConfig): void;
        getIcon(arg0: $EntityAccessor, arg1: $IPluginConfig, arg2: $IElement): $IElement;
        constructor(arg0: $EntityComponentProviderBuilder);
    }
    export class $CustomJadeProvider<T extends $JadeProviderBuilder> implements $IJadeProvider {
        getUid(): $ResourceLocation;
        getDefaultPriority(): number;
        constructor(arg0: T);
        get uid(): $ResourceLocation;
        get defaultPriority(): number;
    }
    export class $CustomBlockComponentProvider extends $CustomToggleableProviderBuilder<$BlockComponentProviderBuilder> implements $IBlockComponentProvider {
        appendTooltip(arg0: $ITooltip, arg1: $BlockAccessor, arg2: $IPluginConfig): void;
        getIcon(arg0: $BlockAccessor, arg1: $IPluginConfig, arg2: $IElement): $IElement;
        constructor(arg0: $BlockComponentProviderBuilder);
    }
    export class $CustomServerDataProvider<T extends $Accessor<never>> extends $CustomJadeProvider<$ServerDataProviderBuilder<T>> implements $IServerDataProvider<T> {
        appendServerData(arg0: $CompoundTag_, arg1: T): void;
        shouldRequestData(arg0: T): boolean;
        constructor(arg0: $ServerDataProviderBuilder<T>);
    }
    export class $CustomToggleableProviderBuilder<T extends $ToggleableProviderBuilder> extends $CustomJadeProvider<T> implements $IToggleableProvider {
        enabledByDefault(): boolean;
        isRequired(): boolean;
        constructor(arg0: T);
        get required(): boolean;
    }
}
