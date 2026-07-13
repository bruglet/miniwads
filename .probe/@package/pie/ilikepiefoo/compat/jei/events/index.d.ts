import { $Object, $Record } from "@package/java/lang";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";

declare module "@package/pie/ilikepiefoo/compat/jei/events" {
    export class $RegisterVanillaCategoryExtensionsEventJS extends $JEIEventJS {
    }
    export class $RegisterIngredientsEventJS extends $JEIEventJS {
    }
    export class $OnRuntimeAvailableEventJS extends $JEIEventJS {
    }
    export class $RegisterRecipeTransferHandlersEventJS extends $Record implements $KubeEvent {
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
    }
    export class $JEIEventJS implements $KubeEvent {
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
    }
    export class $RegisterRecipeCatalystsEventJS extends $JEIEventJS {
    }
    export class $RegisterItemSubtypeEventJS extends $JEIEventJS {
    }
    export class $RegisterRecipesEventJS extends $JEIEventJS {
    }
    export class $RegisterFluidSubtypeEventJS extends $JEIEventJS {
    }
    export class $RegisterAdvancedEventJS extends $JEIEventJS {
    }
    export class $RegisterGUIHandlersEventJS extends $JEIEventJS {
    }
    export class $RegisterCategoriesEventJS extends $JEIEventJS {
    }
}
