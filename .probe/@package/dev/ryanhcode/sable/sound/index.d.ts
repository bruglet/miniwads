import { $SoundSource } from "@package/net/minecraft/sounds";
import { $WeighedSoundEvents, $SoundBufferLibrary, $SoundManager } from "@package/net/minecraft/client/sounds";
import { $CompletableFuture } from "@package/java/util/concurrent";
import { $Channel } from "@package/com/mojang/blaze3d/audio";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $SoundInstance$Attenuation, $Sound, $TickableSoundInstance, $SoundInstance } from "@package/net/minecraft/client/resources/sounds";
import { $SubLevel } from "@package/dev/ryanhcode/sable/sublevel";

declare module "@package/dev/ryanhcode/sable/sound" {
    export class $SoundInstanceDelegated {
    }
    export interface $SoundInstanceDelegated {
        setDelegate(arg0: $MovingSoundInstanceDelegate): void;
        getDelegate(): $MovingSoundInstanceDelegate;
    }
    export class $MovingSoundInstanceDelegate implements $SoundInstance, $TickableSoundInstance {
        getLocation(): $ResourceLocation;
        resolve(arg0: $SoundManager): $WeighedSoundEvents;
        isRelative(): boolean;
        unload(arg0: $Channel): void;
        tick(): void;
        isLooping(): boolean;
        getZ(): number;
        getX(): number;
        getSound(): $Sound;
        getPitch(): number;
        getVolume(): number;
        canStartSilent(): boolean;
        getAttenuation(): $SoundInstance$Attenuation;
        canPlaySound(): boolean;
        getSource(): $SoundSource;
        getY(): number;
        getStream(arg0: $SoundBufferLibrary, arg1: $Sound, arg2: boolean): $CompletableFuture<any>;
        getDelay(): number;
        isStopped(): boolean;
        tickWithChannel(arg0: $Channel): void;
        instance: $SoundInstance;
        constructor(arg0: $SoundInstance, arg1: $SubLevel);
        get location(): $ResourceLocation;
        get relative(): boolean;
        get looping(): boolean;
        get z(): number;
        get x(): number;
        get sound(): $Sound;
        get pitch(): number;
        get volume(): number;
        get attenuation(): $SoundInstance$Attenuation;
        get source(): $SoundSource;
        get y(): number;
        get delay(): number;
        get stopped(): boolean;
    }
}
