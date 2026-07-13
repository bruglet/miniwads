import { $JsonElement_ } from "@package/com/google/gson";
import { $KeyModifier, $KeyModifier_ } from "@package/net/neoforged/neoforge/client/settings";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $KubeIconTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/client/icon";
import { $Minecraft, $KeyMapping } from "@package/net/minecraft/client";
import { $CustomRecipeSchemaFunctionRegistry_, $RecipeSchemaFunctionRegistry_ } from "@package/dev/latvian/mods/kubejs/recipe/schema/function";
import { $HashSet, $HashMap, $Map_ } from "@package/java/util";
import { $EventGroup, $EventHandler, $EventGroupRegistry_, $TargetedEventHandler } from "@package/dev/latvian/mods/kubejs/event";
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
import { $ClientKubeEvent, $LangKubeEvent_ } from "@package/dev/latvian/mods/kubejs/client";
import { $Item, $ItemStack } from "@package/net/minecraft/world/item";
import { $KubeAssetGenerator, $KubeDataGenerator } from "@package/dev/latvian/mods/kubejs/generator";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $DataExport } from "@package/dev/latvian/mods/kubejs/server";
import { $RecipesKubeEvent } from "@package/dev/latvian/mods/kubejs/recipe";
import { $ServerRegistryRegistry_, $BuilderTypeRegistry_ } from "@package/dev/latvian/mods/kubejs/registry";
import { $RecipeViewerEntryType } from "@package/dev/latvian/mods/kubejs/recipe/viewer";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $RecipeManagerKJS } from "@package/dev/latvian/mods/kubejs/core";
import { $LocalWebServer_, $LocalWebServerAPIRegistry_, $LocalWebServerRegistry } from "@package/dev/latvian/mods/kubejs/web";

declare module "@package/com/common/keybindjs/kubejs" {
    export class $KeyBindEvent$KeyBindBuilder {
        getBuildKeyMapping(): $KeyMapping;
        addModifier(keyModifier: $KeyModifier_): $KeyBindEvent$KeyBindBuilder;
        get buildKeyMapping(): $KeyMapping;
    }
    export class $KeyBindUtil {
        findKeyMappingInAllKeyMapping(keyName: string): $KeyMapping;
        isDown(customName: string): boolean;
        getKeyMapping(customName: string): $KeyMapping;
        getAllKeyMappings(): $KeyMapping[];
        getAllKeyName(): string[];
        getAllKeyCategory(): string[];
        /**
         * 请在事件里面使用，在外面使用可能出现问题，此screen仅为方便使用指令来调试kjs
         */
        openKubeJSDebugScreen(): void;
        static INSTANCE: $KeyBindUtil;
        constructor();
        get allKeyMappings(): $KeyMapping[];
        get allKeyName(): string[];
        get allKeyCategory(): string[];
    }
    export class $KeyBindEvent implements $ClientKubeEvent {
        create(customName: string, keyNameKey: string, keyCode: number, keyGroupKey: string): $KeyBindEvent$KeyBindBuilder;
        getClient(): $Minecraft;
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
        get client(): $Minecraft;
    }
    export class $AllKeyBindJSList {
        static RemoveKeySet: $HashSet<string>;
        static HideKeySet: $HashSet<string>;
        static RegisterKeyMappings: $HashMap<string, $KeyMapping>;
        constructor();
    }
    export class $KeyPressedEvent implements $ClientKubeEvent {
        static getModifyerMap(): $HashMap<number, $KeyModifier>;
        getClient(): $Minecraft;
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
        constructor();
        static get modifyerMap(): $HashMap<number, $KeyModifier>;
        get client(): $Minecraft;
    }
    export class $KeyBindModifyEvent implements $ClientKubeEvent {
        /**
         * 移除按键绑定
         */
        remove(keyBindName: string): void;
        /**
         * 隐藏按键，隐藏后将只使用默认按键而不读取options文件
         */
        addHideKey(keyBindName: string): void;
        /**
         * 修改按键的默认按键
         */
        modifyKey(keyBindName: string, keyCode: number): void;
        /**
         * 修改按键的分组
         */
        modifyCategory(keyBindName: string, category: string): void;
        /**
         * 修改按键的默认修饰键
         */
        modifyModifier(keyBindName: string, keyModifier: $KeyModifier_): void;
        /**
         * 给已有按键添加customName用于监听
         */
        addListener(customName: string, keyName: string): void;
        getClient(): $Minecraft;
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
        constructor();
        get client(): $Minecraft;
    }
    export class $KeyBindEvents {
        static GROUP: $EventGroup;
        static KEY_PRESS: $TargetedEventHandler<string>;
        static KEY_RELEASE_GUI: $TargetedEventHandler<string>;
        static KEY_RELEASE: $TargetedEventHandler<string>;
        static KEY_MODIFY: $EventHandler;
        static KEY_PRESS_GUI: $TargetedEventHandler<string>;
        static FIRST_KEY_PRESS: $TargetedEventHandler<string>;
        static FIRST_KEY_PRESS_GUI: $TargetedEventHandler<string>;
        static KEY_BINDING: $EventHandler;
    }
    export interface $KeyBindEvents {
    }
    export class $KeyBindJSPlugin implements $KubeJSPlugin {
        registerEvents(registry: $EventGroupRegistry_): void;
        registerBindings(bindings: $BindingRegistry_): void;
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
        registerTypeWrappers(registry: $TypeWrapperRegistry): void;
        afterScriptsLoaded(manager: $ScriptManager): void;
        /**
         * @deprecated
         */
        clearCaches(): void;
        initStartup(): void;
        registerRecordDefaults(registry: $RecordDefaultsRegistry_): void;
        attachLevelData(event: $AttachedData<$Level_>): void;
        breakpoint(args: $Object[]): void;
        afterInit(): void;
        constructor();
    }
}
