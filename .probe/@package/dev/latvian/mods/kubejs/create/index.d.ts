import { $JsonElement_ } from "@package/com/google/gson";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $KubeIconTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/client/icon";
import { $CustomRecipeSchemaFunctionRegistry_, $RecipeSchemaFunctionRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/schema/function";
import { $Map_ } from "@package/java/util";
import { $EventGroupRegistry_ } from "@package/dev/latvian/mods/kubejs/event";
import { $RecipeComponentTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/component";
import { $Consumer_ } from "@package/java/util/function";
import { $AttachedData, $NameProvider$Registry_ } from "@package/dev/latvian/mods/kubejs/util";
import { $RecipePostProcessorTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/schema/postprocessing";
import { $KubeJSPlugin, $ClassFilter } from "@package/dev/latvian/mods/kubejs/plugin";
import { $RecipeFactoryRegistry, $RecipeMappingRegistry, $RecipeSchemaRegistry } from "@package/dev/latvian/mods/kubejs/recipe/schema";
import { $Object } from "@package/java/lang";
import { $DataComponentTypeInfoRegistry_, $BindingRegistry_, $TypeDescriptionRegistry, $RecordDefaultsRegistry_, $TypeWrapperRegistry, $ScriptManager } from "@package/dev/latvian/mods/kubejs/script";
import { $BlockEntityAttachmentRegistry_ } from "@package/dev/latvian/mods/kubejs/block/entity";
import { $Level_ } from "@package/net/minecraft/world/level";
import { $IngredientActionTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/ingredientaction";
import { $LangKubeEvent_ } from "@package/dev/latvian/mods/kubejs/client";
import { $Item, $ItemStack } from "@package/net/minecraft/world/item";
import { $KubeAssetGenerator, $KubeDataGenerator } from "@package/dev/latvian/mods/kubejs/generator";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $DataExport } from "@package/dev/latvian/mods/kubejs/server";
import { $RecipesKubeEvent } from "@package/dev/latvian/mods/kubejs/recipe";
import { $RecipeViewerEntryType } from "@package/dev/latvian/mods/kubejs/recipe/viewer";
import { $ServerRegistryRegistry_, $BuilderTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/registry";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $RecipeManagerKJS } from "@package/dev/latvian/mods/kubejs/core";
import { $LocalWebServer_, $LocalWebServerAPIRegistry_, $LocalWebServerRegistry } from "@package/dev/latvian/mods/kubejs/web";
export * as events from "@package/dev/latvian/mods/kubejs/create/events";
export * as recipe from "@package/dev/latvian/mods/kubejs/create/recipe";
export * as wrapper from "@package/dev/latvian/mods/kubejs/create/wrapper";
export * as core from "@package/dev/latvian/mods/kubejs/create/core";
export * as item from "@package/dev/latvian/mods/kubejs/create/item";

declare module "@package/dev/latvian/mods/kubejs/create" {
    export class $KubeJSCreatePlugin implements $KubeJSPlugin {
        registerRecipeComponents(registry: $RecipeComponentTypeRegistry_): void;
        registerBuilderTypes(registry: $BuilderTypeRegistry_): void;
        registerEvents(registry: $EventGroupRegistry_): void;
        registerBindings(bindings: $BindingRegistry_): void;
        registerRecipeSchemas(registry: $RecipeSchemaRegistry): void;
        registerDataComponentTypeDescriptions(registry: $DataComponentTypeInfoRegistry_): void;
        registerTypeWrappers(registry: $TypeWrapperRegistry): void;
        afterInit(): void;
        init(): void;
        attachServerData(event: $AttachedData<$MinecraftServer>): void;
        registerLocalWebServerAPIs(registry: $LocalWebServerAPIRegistry_): void;
        registerItemNameProviders(registry: $NameProvider$Registry_<$Item, $ItemStack>): void;
        registerClasses(filter: $ClassFilter): void;
        registerTypeDescriptions(registry: $TypeDescriptionRegistry): void;
        registerIconTypes(registry: $KubeIconTypeRegistry_): void;
        generateData(generator: $KubeDataGenerator): void;
        registerServerRegistries(registry: $ServerRegistryRegistry_): void;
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
        registerLocalWebServerWithAuth(registry: $LocalWebServerRegistry): void;
        attachPlayerData(event: $AttachedData<$Player>): void;
        beforeScriptsLoaded(manager: $ScriptManager): void;
        afterScriptsLoaded(manager: $ScriptManager): void;
        /**
         * @deprecated
         */
        clearCaches(): void;
        initStartup(): void;
        registerRecordDefaults(registry: $RecordDefaultsRegistry_): void;
        attachLevelData(event: $AttachedData<$Level_>): void;
        breakpoint(args: $Object[]): void;
        constructor();
    }
    export class $KubeJSCreate {
        constructor();
    }
}
