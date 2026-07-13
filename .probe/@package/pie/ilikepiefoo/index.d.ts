import { $JsonElement_ } from "@package/com/google/gson";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $KubeIconTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/client/icon";
import { $CustomRecipeSchemaFunctionRegistry_, $RecipeSchemaFunctionRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/schema/function";
import { $Map_ } from "@package/java/util";
import { $EventGroupRegistry_ } from "@package/dev/latvian/mods/kubejs/event";
import { $PlayerEvent$Clone, $PlayerEvent$PlayerChangedDimensionEvent, $PlayerEvent$PlayerRespawnEvent } from "@package/net/neoforged/neoforge/event/entity/player";
import { $RecipeComponentTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/component";
import { $Consumer_ } from "@package/java/util/function";
import { $NameProvider$Registry_, $AttachedData } from "@package/dev/latvian/mods/kubejs/util";
import { $RecipePostProcessorTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/schema/postprocessing";
import { $ClassFilter, $KubeJSPlugin } from "@package/dev/latvian/mods/kubejs/plugin";
import { $RecipeMappingRegistry, $RecipeSchemaRegistry, $RecipeFactoryRegistry } from "@package/dev/latvian/mods/kubejs/recipe/schema";
import { $Object } from "@package/java/lang";
import { $DataComponentTypeInfoRegistry_, $BindingRegistry_, $TypeWrapperRegistry, $ScriptManager, $TypeDescriptionRegistry, $RecordDefaultsRegistry_ } from "@package/dev/latvian/mods/kubejs/script";
import { $BlockEntityAttachmentRegistry_ } from "@package/dev/latvian/mods/kubejs/block/entity";
import { $Level_ } from "@package/net/minecraft/world/level";
import { $IngredientActionTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/ingredientaction";
import { $LangKubeEvent_ } from "@package/dev/latvian/mods/kubejs/client";
import { $Item, $ItemStack } from "@package/net/minecraft/world/item";
import { $KubeAssetGenerator, $KubeDataGenerator } from "@package/dev/latvian/mods/kubejs/generator";
import { $IEventBus } from "@package/net/neoforged/bus/api";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $DataExport } from "@package/dev/latvian/mods/kubejs/server";
import { $RecipesKubeEvent } from "@package/dev/latvian/mods/kubejs/recipe";
import { $ServerRegistryRegistry_, $BuilderTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/registry";
import { $RecipeViewerEntryType } from "@package/dev/latvian/mods/kubejs/recipe/viewer";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $EntityEvent$EnteringSection } from "@package/net/neoforged/neoforge/event/entity";
import { $AnimalTameEvent } from "@package/net/neoforged/neoforge/event/entity/living";
import { $RecipeManagerKJS } from "@package/dev/latvian/mods/kubejs/core";
import { $LocalWebServer_, $LocalWebServerAPIRegistry_, $LocalWebServerRegistry } from "@package/dev/latvian/mods/kubejs/web";
export * as compat from "@package/pie/ilikepiefoo/compat";
export * as events from "@package/pie/ilikepiefoo/events";
export * as player from "@package/pie/ilikepiefoo/player";
export * as util from "@package/pie/ilikepiefoo/util";

declare module "@package/pie/ilikepiefoo" {
    export class $KubeJSAdditions {
        static init(): void;
        static MOD_ID: string;
        constructor();
    }
    export class $KubeJSAdditionsNeoForge {
        constructor(arg0: $IEventBus);
    }
    export class $AdditionsPlugin implements $KubeJSPlugin {
        registerEvents(arg0: $EventGroupRegistry_): void;
        registerTypeWrappers(arg0: $TypeWrapperRegistry): void;
        initStartup(): void;
        init(): void;
        attachServerData(event: $AttachedData<$MinecraftServer>): void;
        registerLocalWebServerAPIs(registry: $LocalWebServerAPIRegistry_): void;
        registerItemNameProviders(registry: $NameProvider$Registry_<$Item, $ItemStack>): void;
        registerRecipeComponents(registry: $RecipeComponentTypeRegistry_): void;
        registerClasses(filter: $ClassFilter): void;
        registerBuilderTypes(registry: $BuilderTypeRegistry_): void;
        registerTypeDescriptions(registry: $TypeDescriptionRegistry): void;
        registerIconTypes(registry: $KubeIconTypeRegistry_): void;
        generateData(generator: $KubeDataGenerator): void;
        registerServerRegistries(registry: $ServerRegistryRegistry_): void;
        registerBindings(bindings: $BindingRegistry_): void;
        registerRecipeSchemas(registry: $RecipeSchemaRegistry): void;
        registerLocalWebServer(registry: $LocalWebServerRegistry): void;
        generateLang(event: $LangKubeEvent_): void;
        exportServerData(arg0: $DataExport): void;
        beforeRecipeLoading(event: $RecipesKubeEvent, manager: $RecipeManagerKJS, recipeJsons: $Map_<$ResourceLocation_, $JsonElement_>): void;
        registerRecipeFactories(registry: $RecipeFactoryRegistry): void;
        localWebServerStarted(server: $LocalWebServer_): void;
        generateAssets(generator: $KubeAssetGenerator): void;
        registerRecipeMappings(registry: $RecipeMappingRegistry): void;
        registerBlockEntityAttachments(registry: $BlockEntityAttachmentRegistry_): void;
        registerRecipeViewerEntryTypes(registry: $Consumer_<$RecipeViewerEntryType>): void;
        registerRecipePostProcessors(registry: $RecipePostProcessorTypeRegistry_): void;
        registerIngredientActionTypes(registry: $IngredientActionTypeRegistry_): void;
        registerRecipeSchemaFunctionTypes(registry: $RecipeSchemaFunctionRegistry_): void;
        registerCustomRecipeSchemaFunctions(registry: $CustomRecipeSchemaFunctionRegistry_): void;
        registerDataComponentTypeDescriptions(registry: $DataComponentTypeInfoRegistry_): void;
        registerLocalWebServerWithAuth(registry: $LocalWebServerRegistry): void;
        attachPlayerData(event: $AttachedData<$Player>): void;
        beforeScriptsLoaded(manager: $ScriptManager): void;
        afterScriptsLoaded(manager: $ScriptManager): void;
        /**
         * @deprecated
         */
        clearCaches(): void;
        registerRecordDefaults(registry: $RecordDefaultsRegistry_): void;
        attachLevelData(event: $AttachedData<$Level_>): void;
        breakpoint(args: $Object[]): void;
        afterInit(): void;
        constructor();
    }
    export class $BuildConfig {
        static MOD_ID: string;
        static MOD_NAME: string;
        static MOD_VERSION: string;
    }
    export class $AdditionsPlugin$EmptyHandler {
    }
    export interface $AdditionsPlugin$EmptyHandler {
        handle(): void;
    }
    /**
     * Values that may be interpreted as {@link $AdditionsPlugin$EmptyHandler}.
     */
    export type $AdditionsPlugin$EmptyHandler_ = (() => void);
    export class $EventHandler {
        static init(): void;
        static onPlayerChangeDimension(arg0: $PlayerEvent$PlayerChangedDimensionEvent): void;
        static onPlayerRespawn(arg0: $PlayerEvent$PlayerRespawnEvent): void;
        static onEntityEnterChunk(arg0: $EntityEvent$EnteringSection): void;
        static onEntityTame(arg0: $AnimalTameEvent): void;
        static onPlayerClone(arg0: $PlayerEvent$Clone): void;
        constructor();
    }
}
