import { $Level } from "@package/net/minecraft/world/level";
import { $SimpleRegionStorage, $ChunkStorage } from "@package/net/minecraft/world/level/chunk/storage";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $Component } from "@package/net/minecraft/network/chat";
import { $ResourceKey_, $ResourceKey } from "@package/net/minecraft/resources";
import { $LevelStorageSource$LevelStorageAccess } from "@package/net/minecraft/world/level/storage";
import { $Set } from "@package/java/util";
import { $AutoCloseable, $Record } from "@package/java/lang";
import { $DataFixer } from "@package/com/mojang/datafixers";

declare module "@package/net/minecraft/util/worldupdate" {
    export class $WorldUpgrader$SimpleRegionStorageUpgrader extends $WorldUpgrader$AbstractUpgrader<$SimpleRegionStorage> {
    }
    export class $WorldUpgrader$ChunkUpgrader extends $WorldUpgrader$AbstractUpgrader<$ChunkStorage> {
    }
    export class $WorldUpgrader$EntityUpgrader extends $WorldUpgrader$SimpleRegionStorageUpgrader {
    }
    export class $WorldUpgrader$AbstractUpgrader<T extends $AutoCloseable> {
    }
    export class $WorldUpgrader$PoiUpgrader extends $WorldUpgrader$SimpleRegionStorageUpgrader {
    }
    export class $WorldUpgrader {
        cancel(): void;
        levels(): $Set<$ResourceKey<$Level>>;
        isFinished(): boolean;
        getProgress(): number;
        getStatus(): $Component;
        getSkipped(): number;
        getConverted(): number;
        getTotalChunks(): number;
        dimensionProgress(level: $ResourceKey_<$Level>): number;
        constructor(levelStorage: $LevelStorageSource$LevelStorageAccess, dataFixer: $DataFixer, registryAccess: $RegistryAccess, eraseCache: boolean, recreateRegionFiles: boolean);
        get finished(): boolean;
        get progress(): number;
        get status(): $Component;
        get skipped(): number;
        get converted(): number;
        get totalChunks(): number;
    }
    export class $WorldUpgrader$FileToUpgrade extends $Record {
    }
    export class $WorldUpgrader$DimensionToUpgrade<T> extends $Record {
    }
}
