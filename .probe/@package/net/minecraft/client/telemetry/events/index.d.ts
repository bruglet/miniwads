import { $Duration_ } from "@package/java/time";
import { $GameType_ } from "@package/net/minecraft/world/level";
import { $Codec } from "@package/com/mojang/serialization";
import { $TelemetryProperty_, $TelemetryPropertyMap$Builder, $TelemetryEventSender_ } from "@package/net/minecraft/client/telemetry";
import { $Record } from "@package/java/lang";
import { $Stopwatch } from "@package/com/google/common/base";

declare module "@package/net/minecraft/client/telemetry/events" {
    export class $GameLoadTimesEvent {
        setBootstrapTime(bootstrapTime: number): void;
        beginStep(measurement: $TelemetryProperty_<$GameLoadTimesEvent$Measurement_>, stopwatch: $Stopwatch): void;
        beginStep(measurement: $TelemetryProperty_<$GameLoadTimesEvent$Measurement_>): void;
        endStep(measurement: $TelemetryProperty_<$GameLoadTimesEvent$Measurement_>): void;
        send(sender: $TelemetryEventSender_): void;
        static INSTANCE: $GameLoadTimesEvent;
        set bootstrapTime(value: number);
    }
    export class $WorldLoadTimesEvent {
        send(sender: $TelemetryEventSender_): void;
        constructor(newWorld: boolean, wordLoadDuration: $Duration_ | null);
    }
    export class $WorldUnloadEvent {
        setTime(time: number): void;
        onPlayerInfoReceived(): void;
        send(sender: $TelemetryEventSender_): void;
        constructor();
        set time(value: number);
    }
    export class $AggregatedTelemetryEvent {
        start(): void;
        stop(): void;
        tick(sender: $TelemetryEventSender_): void;
        sendEvent(sender: $TelemetryEventSender_): void;
        takeSample(): void;
        shouldSentEvent(): boolean;
        shouldTakeSample(): boolean;
        constructor();
    }
    export class $GameLoadTimesEvent$Measurement extends $Record {
        millis(): number;
        static CODEC: $Codec<$GameLoadTimesEvent$Measurement>;
        constructor(arg0: number);
    }
    export class $PerformanceMetricsEvent extends $AggregatedTelemetryEvent {
        constructor();
    }
    export class $WorldLoadEvent {
        setGameMode(gameMode: $GameType_, isHardcore: boolean): void;
        addProperties(builder: $TelemetryPropertyMap$Builder): void;
        setServerBrand(minigameName: string): void;
        send(sender: $TelemetryEventSender_): boolean;
        constructor(minigameName: string | null);
        set serverBrand(value: string);
    }
}
