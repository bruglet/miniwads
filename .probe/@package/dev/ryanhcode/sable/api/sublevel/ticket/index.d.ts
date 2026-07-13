import { $ObjectSet } from "@package/it/unimi/dsi/fastutil/objects";
import { $Codec } from "@package/com/mojang/serialization";
import { $GlobalSavedSubLevelPointer, $GlobalSavedSubLevelPointer_ } from "@package/dev/ryanhcode/sable/sublevel/storage/holding";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Record } from "@package/java/lang";
import { $UUID_, $UUID } from "@package/java/util";
import { $Unit } from "@package/net/minecraft/util";

declare module "@package/dev/ryanhcode/sable/api/sublevel/ticket" {
    export class $SubLevelLoadingTicket<T> {
        getKey(): T;
        getType(): $SubLevelLoadingTicketType<T>;
        getSubLevelId(): $UUID;
        constructor(arg0: $SubLevelLoadingTicketType_<T>, arg1: $UUID_, arg2: T);
        get key(): T;
        get type(): $SubLevelLoadingTicketType<T>;
        get subLevelId(): $UUID;
    }
    export class $SubLevelLoadingTicketType<T> extends $Record {
        name(): $ResourceLocation;
        static create<T>(arg0: $ResourceLocation_, arg1: $Codec<T>): $SubLevelLoadingTicketType<T>;
        codec(): $Codec<T>;
        static byName(arg0: $ResourceLocation_): $SubLevelLoadingTicketType<never>;
        static COMMAND_FORCED: $SubLevelLoadingTicketType<$Unit>;
        constructor(name: $ResourceLocation_, codec: $Codec<T>);
    }
    export class $SubLevelTicketInfo {
        tickets(): $ObjectSet<$SubLevelLoadingTicket<never>>;
        setPointer(arg0: $GlobalSavedSubLevelPointer_): void;
        getPointer(): $GlobalSavedSubLevelPointer;
        constructor();
        constructor(arg0: $GlobalSavedSubLevelPointer_, arg1: $ObjectSet<$SubLevelLoadingTicket<never>>);
    }
}
