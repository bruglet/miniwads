import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $ServerPlayer, $ServerBossEvent } from "@package/net/minecraft/server/level";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $UUID_, $Collection_, $Collection } from "@package/java/util";

declare module "@package/net/minecraft/server/bossevents" {
    export class $CustomBossEvents {
        remove(bossbar: $CustomBossEvent): void;
        get(id: $ResourceLocation_): $CustomBossEvent;
        load(tag: $CompoundTag_, levelRegistry: $HolderLookup$Provider): void;
        save(levelRegistry: $HolderLookup$Provider): $CompoundTag;
        create(id: $ResourceLocation_, name: $Component_): $CustomBossEvent;
        getIds(): $Collection<$ResourceLocation>;
        onPlayerConnect(player: $ServerPlayer): void;
        onPlayerDisconnect(player: $ServerPlayer): void;
        getEvents(): $Collection<$CustomBossEvent>;
        constructor();
        get ids(): $Collection<$ResourceLocation>;
        get events(): $Collection<$CustomBossEvent>;
    }
    export class $CustomBossEvent extends $ServerBossEvent {
        static load(tag: $CompoundTag_, id: $ResourceLocation_, levelRegistry: $HolderLookup$Provider): $CustomBossEvent;
        getValue(): number;
        save(levelRegistry: $HolderLookup$Provider): $CompoundTag;
        setValue(max: number): void;
        getDisplayName(): $Component;
        getMax(): number;
        setMax(max: number): void;
        setPlayers(serverPlayerList: $Collection_<$ServerPlayer>): boolean;
        /**
         * Makes the boss visible to the given player.
         */
        onPlayerConnect(player: $ServerPlayer): void;
        /**
         * Makes the boss visible to the given player.
         */
        onPlayerDisconnect(player: $ServerPlayer): void;
        getTextId(): $ResourceLocation;
        addOfflinePlayer(player: $UUID_): void;
        constructor(id: $ResourceLocation_, name: $Component_);
        get displayName(): $Component;
        set players(value: $Collection_<$ServerPlayer>);
        get textId(): $ResourceLocation;
    }
}
