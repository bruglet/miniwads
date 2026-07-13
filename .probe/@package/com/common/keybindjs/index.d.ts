import { $IEventBus } from "@package/net/neoforged/bus/api";
import { $ModContainer } from "@package/net/neoforged/fml";
export * as kubejs from "@package/com/common/keybindjs/kubejs";
export * as oi from "@package/com/common/keybindjs/oi";

declare module "@package/com/common/keybindjs" {
    export class $Keybindjs {
        static MODID: string;
        constructor(modEventBus: $IEventBus, modContainer: $ModContainer);
    }
}
