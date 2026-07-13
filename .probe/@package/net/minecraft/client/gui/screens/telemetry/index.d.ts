import { $DoubleConsumer_ } from "@package/java/util/function";
import { $Screen, $Screen$DeferredTooltipRendering } from "@package/net/minecraft/client/gui/screens";
import { $NarratableEntry } from "@package/net/minecraft/client/gui/narration";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Renderable, $AbstractScrollWidget } from "@package/net/minecraft/client/gui/components";
import { $Options } from "@package/net/minecraft/client";
import { $List } from "@package/java/util";
import { $Font } from "@package/net/minecraft/client/gui";
import { $Record } from "@package/java/lang";

declare module "@package/net/minecraft/client/gui/screens/telemetry" {
    export class $TelemetryInfoScreen extends $Screen {
        static MENU_BACKGROUND: $ResourceLocation;
        renderables: $List<$Renderable>;
        static INWORLD_HEADER_SEPARATOR: $ResourceLocation;
        static INWORLD_FOOTER_SEPARATOR: $ResourceLocation;
        narratables: $List<$NarratableEntry>;
        width: number;
        deferredTooltipRendering: $Screen$DeferredTooltipRendering;
        static FOOTER_SEPARATOR: $ResourceLocation;
        static HEADER_SEPARATOR: $ResourceLocation;
        height: number;
        constructor(lastScreen: $Screen, options: $Options);
    }
    export class $TelemetryEventWidget extends $AbstractScrollWidget {
        setOnScrolledListener(onScrolledListener: $DoubleConsumer_ | null): void;
        onOptInChanged(optIn: boolean): void;
        updateLayout(): void;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        active: boolean;
        constructor(x: number, y: number, width: number, height: number, font: $Font);
        set onScrolledListener(value: $DoubleConsumer_ | null);
    }
    export class $TelemetryEventWidget$ContentBuilder {
    }
    export class $TelemetryEventWidget$Content extends $Record {
    }
}
