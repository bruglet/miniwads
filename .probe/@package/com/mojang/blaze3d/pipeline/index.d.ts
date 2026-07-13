import { $FramebufferRenderTargetAccessor } from "@package/foundry/veil/mixin/framebuffer/accessor";
import { $ConcurrentLinkedQueue } from "@package/java/util/concurrent";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $AdvancedFbo } from "@package/foundry/veil/api/client/render/framebuffer";
import { $Enum } from "@package/java/lang";
import { $RenderTargetExtension, $PerformanceRenderTargetExtension } from "@package/foundry/veil/ext";

declare module "@package/com/mojang/blaze3d/pipeline" {
    export class $MainTarget$AttachmentState extends $Enum<$MainTarget$AttachmentState> {
    }
    /**
     * Values that may be interpreted as {@link $MainTarget$AttachmentState}.
     */
    export type $MainTarget$AttachmentState_ = "none" | "color" | "depth" | "color_depth";
    export class $RenderCall {
    }
    export interface $RenderCall {
        execute(): void;
    }
    /**
     * Values that may be interpreted as {@link $RenderCall}.
     */
    export type $RenderCall_ = (() => void);
    export class $RenderTarget implements $FramebufferRenderTargetAccessor, $PerformanceRenderTargetExtension, $RenderTargetExtension {
        clear(useDepth: boolean): void;
        resize(width: number, height: number, disableBlend: boolean): void;
        bindRead(): void;
        unbindRead(): void;
        setClearColor(red: number, green: number, blue: number, alpha: number): void;
        checkStatus(): void;
        blitToScreen(width: number, height: number): void;
        blitToScreen(width: number, height: number, disableBlend: boolean): void;
        unbindWrite(): void;
        destroyBuffers(): void;
        bindWrite(useDepth: boolean): void;
        veil$getTexture(arg0: number): number;
        handler$blb000$veil$clear(arg0: boolean, arg1: $CallbackInfo): void;
        isStencilEnabled(): boolean;
        veil$clearColorBuffer(useDepth: boolean): void;
        getColorTextureId(): number;
        createBuffers(width: number, height: number, disableBlend: boolean): void;
        veil$setWrapper(arg0: $AdvancedFbo): void;
        enableStencil(): void;
        setFilterMode(filterMode: number): void;
        getDepthTextureId(): number;
        copyDepthFrom(otherTarget: $RenderTarget): void;
        handler$blk000$veil$bindRead(arg0: $CallbackInfo): void;
        handler$blk000$veil$getColorTextureId(arg0: $CallbackInfoReturnable<any>): void;
        handler$blb000$veil$copyDepthFrom(arg0: $RenderTarget, arg1: $CallbackInfo): void;
        handler$blk000$veil$bindWrite(arg0: boolean, arg1: $CallbackInfo): void;
        handler$blk000$veil$createBuffers(arg0: $CallbackInfo): void;
        handler$blk000$veil$getDepthTextureId(arg0: $CallbackInfoReturnable<any>): void;
        handler$blk000$veil$destroyBuffers(arg0: $CallbackInfo): void;
        getClearChannels(): number[];
        useDepth: boolean;
        filterMode: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        height: number;
        constructor(useDepth: boolean);
        get stencilEnabled(): boolean;
        get colorTextureId(): number;
        get depthTextureId(): number;
        get clearChannels(): number[];
    }
    export class $MainTarget extends $RenderTarget {
        useDepth: boolean;
        filterMode: number;
        static DEFAULT_HEIGHT: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        static DEFAULT_WIDTH: number;
        height: number;
        constructor(width: number, height: number);
    }
    export class $RenderPipeline {
        recordRenderCall(renderCall: $RenderCall_): void;
        getProcessedQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        getRecordingQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        beginRecording(): boolean;
        endRecording(): void;
        endProcessing(): void;
        startRendering(): $ConcurrentLinkedQueue<$RenderCall>;
        canBeginProcessing(): boolean;
        beginProcessing(): boolean;
        processRecordedQueue(): void;
        canBeginRecording(): boolean;
        constructor();
        get processedQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        get recordingQueue(): $ConcurrentLinkedQueue<$RenderCall>;
    }
    export class $MainTarget$Dimension {
    }
    export class $TextureTarget extends $RenderTarget {
        useDepth: boolean;
        filterMode: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        height: number;
        constructor(width: number, height: number, useDepth: boolean, clearError: boolean);
    }
}
