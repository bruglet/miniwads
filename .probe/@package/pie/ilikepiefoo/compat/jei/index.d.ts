import { $EventGroupRegistry_, $EventGroup, $EventHandler } from "@package/dev/latvian/mods/kubejs/event";
export * as builder from "@package/pie/ilikepiefoo/compat/jei/builder";
export * as impl from "@package/pie/ilikepiefoo/compat/jei/impl";
export * as events from "@package/pie/ilikepiefoo/compat/jei/events";

declare module "@package/pie/ilikepiefoo/compat/jei" {
    export class $JEIEvents {
        static register(arg0: $EventGroupRegistry_): void;
        static GROUP: $EventGroup;
        static REGISTER_RECIPE_TRANSFER_HANDLERS: $EventHandler;
        static ON_RUNTIME_AVAILABLE: $EventHandler;
        static REGISTER_CATEGORIES: $EventHandler;
        static REGISTER_ITEM_SUBTYPES: $EventHandler;
        static REGISTER_FLUID_SUBTYPES: $EventHandler;
        static REGISTER_VANILLA_CATEGORY_EXTENSIONS: $EventHandler;
        static REGISTER_RECIPE_CATALYSTS: $EventHandler;
        static REGISTER_ADVANCED: $EventHandler;
        static REGISTER_INGREDIENTS: $EventHandler;
        static REGISTER_GUI_HANDLERS: $EventHandler;
        static REGISTER_RECIPES: $EventHandler;
    }
    export interface $JEIEvents {
    }
    export class $JEIDrawableWrapper {
        constructor();
    }
}
