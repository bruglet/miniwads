import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $InputConstants$Key } from "@package/com/mojang/blaze3d/platform";

declare module "@package/pie/ilikepiefoo/compat/jei/builder" {
    export class $RecipeCategoryBuilder$IsRecipeHandledByCategory<T> {
    }
    export interface $RecipeCategoryBuilder$IsRecipeHandledByCategory<T> {
        isHandled(arg0: T): boolean;
    }
    /**
     * Values that may be interpreted as {@link $RecipeCategoryBuilder$IsRecipeHandledByCategory}.
     */
    export type $RecipeCategoryBuilder$IsRecipeHandledByCategory_<T> = ((arg0: T) => boolean);
    export class $RecipeCategoryBuilder$TooltipHandler<T> {
    }
    export interface $RecipeCategoryBuilder$TooltipHandler<T> {
    }
    export class $RecipeCategoryBuilder$SetRecipeHandler<T> {
    }
    export interface $RecipeCategoryBuilder$SetRecipeHandler<T> {
    }
    export class $RecipeCategoryWrapperBuilder<T> extends $RecipeCategoryBuilder<T> {
    }
    export class $RecipeCategoryBuilder$GetRegisterName<T> {
    }
    export interface $RecipeCategoryBuilder$GetRegisterName<T> {
        getRegistryName(arg0: T): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $RecipeCategoryBuilder$GetRegisterName}.
     */
    export type $RecipeCategoryBuilder$GetRegisterName_<T> = ((arg0: T) => $ResourceLocation_);
    export class $RecipeCategoryBuilder$DrawHandler<T> {
    }
    export interface $RecipeCategoryBuilder$DrawHandler<T> {
    }
    export class $RecipeCategoryBuilder$InputHandler<T> {
    }
    export interface $RecipeCategoryBuilder$InputHandler<T> {
        handleInput(arg0: T, arg1: number, arg2: number, arg3: $InputConstants$Key): boolean;
    }
    /**
     * Values that may be interpreted as {@link $RecipeCategoryBuilder$InputHandler}.
     */
    export type $RecipeCategoryBuilder$InputHandler_<T> = ((arg0: T, arg1: number, arg2: number, arg3: $InputConstants$Key) => boolean);
    export class $RecipeCategoryBuilder<T> {
    }
}
