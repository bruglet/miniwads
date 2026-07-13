import { $Codec } from "@package/com/mojang/serialization";
import { $Rect2i } from "@package/net/minecraft/client/renderer";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $ITooltip } from "@package/snownee/jade/api";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $GuiSpriteScaling$NineSlice_ } from "@package/net/minecraft/client/resources/metadata/gui";
import { $JadeFluidObject } from "@package/snownee/jade/api/fluid";
import { $List } from "@package/java/util";
import { $StyledElement } from "@package/snownee/jade/impl/ui";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";
import { $Enum, $Record, $Object, $Cloneable } from "@package/java/lang";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $Vec2 } from "@package/net/minecraft/world/phys";

declare module "@package/snownee/jade/api/ui" {
    export class $ColorPalette extends $Record {
        get(arg0: $MessageType_): number;
        info(): number;
        normal(): number;
        warning(): number;
        danger(): number;
        failure(): number;
        title(): number;
        success(): number;
        static CODEC: $Codec<$ColorPalette>;
        static DEFAULT: $ColorPalette;
        constructor(normal: number, info: number, title: number, success: number, warning: number, danger: number, failure: number);
    }
    export class $IBoxElement {
    }
    export interface $IBoxElement extends $IElement, $StyledElement {
        getTooltip(): $ITooltip;
        getStyle(): $BoxStyle;
        setIcon(arg0: $IElement): void;
        padding(arg0: $ScreenDirection_): number;
        getBoxProgress(): number;
        setPadding(arg0: $ScreenDirection_, arg1: number): void;
        clearBoxProgress(): void;
        setBoxProgress(arg0: $MessageType_, arg1: number): void;
        get tooltip(): $ITooltip;
        get style(): $BoxStyle;
        set icon(value: $IElement);
    }
    export class $MessageType extends $Enum<$MessageType> {
        static values(): $MessageType[];
        static valueOf(arg0: string): $MessageType;
        static parse(arg0: string): $MessageType;
        static DANGER: $MessageType;
        static SUCCESS: $MessageType;
        static TITLE: $MessageType;
        static INFO: $MessageType;
        static WARNING: $MessageType;
        static FAILURE: $MessageType;
        static NORMAL: $MessageType;
    }
    /**
     * Values that may be interpreted as {@link $MessageType}.
     */
    export type $MessageType_ = "normal" | "info" | "title" | "success" | "warning" | "danger" | "failure";
    export class $BoxStyle$SpriteBase extends $BoxStyle {
        clone(): $Object;
        static blitNineSlicedSprite(arg0: $GuiGraphics, arg1: $TextureAtlasSprite, arg2: $GuiSpriteScaling$NineSlice_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        static blitSprite(arg0: $GuiGraphics, arg1: $ResourceLocation_, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        withIconSprite: $ResourceLocation;
        static CODEC: $Codec<$BoxStyle>;
        boxProgressColors: $ColorPalette;
        sprite: $ResourceLocation;
        static GRADIENT_BORDER_CODEC: $Codec<$BoxStyle$GradientBorder>;
        static SPRITE_BASE_CODEC: $Codec<$BoxStyle$SpriteBase>;
        constructor(arg0: (number[]) | undefined, arg1: $ColorPalette_, arg2: (number[]) | undefined, arg3: $ResourceLocation_, arg4: ($ResourceLocation_) | undefined);
    }
    export class $BoxStyle$GradientBorder extends $BoxStyle {
        clone(): $Object;
        borderColor: number[];
        static CODEC: $Codec<$BoxStyle>;
        static GRADIENT_BORDER_CODEC: $Codec<$BoxStyle$GradientBorder>;
        roundCorner: boolean;
        bgColor: number;
        boxProgressColors: $ColorPalette;
        static TRANSPARENT: $BoxStyle$GradientBorder;
        static DEFAULT_NESTED_BOX: $BoxStyle$GradientBorder;
        static DEFAULT_VIEW_GROUP: $BoxStyle$GradientBorder;
        static SPRITE_BASE_CODEC: $Codec<$BoxStyle$SpriteBase>;
    }
    export class $IElementHelper {
        static get(): $IElementHelper;
    }
    export interface $IElementHelper {
        box(arg0: $ITooltip, arg1: $BoxStyle): $IBoxElement;
        text(arg0: $Component_): $ITextElement;
        item(arg0: $ItemStack_, arg1: number, arg2: string): $IElement;
        item(arg0: $ItemStack_, arg1: number): $IElement;
        item(arg0: $ItemStack_): $IElement;
        fluid(arg0: $JadeFluidObject): $IElement;
        sprite(arg0: $ResourceLocation_, arg1: number, arg2: number): $IElement;
        tooltip(): $ITooltip;
        progress(arg0: number, arg1: $Component_, arg2: $ProgressStyle, arg3: $BoxStyle, arg4: boolean): $IElement;
        progress(arg0: number, arg1: $ResourceLocation_, arg2: $ResourceLocation_, arg3: number, arg4: number, arg5: boolean): $IElement;
        progress(arg0: number): $IElement;
        smallItem(arg0: $ItemStack_): $IElement;
        spacer(arg0: number, arg1: number): $IElement;
        progressStyle(): $ProgressStyle;
    }
    export class $IElement {
    }
    export interface $IElement {
        size(arg0: $Vec2): $IElement;
        getMessage(): string;
        message(arg0: string): $IElement;
        getSize(): $Vec2;
        tag(arg0: $ResourceLocation_): $IElement;
        align(arg0: $IElement$Align_): $IElement;
        getTranslation(): $Vec2;
        clearCachedMessage(): $IElement;
        getCachedMessage(): string;
        getCachedSize(): $Vec2;
        translate(arg0: $Vec2): $IElement;
        getTag(): $ResourceLocation;
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        getAlignment(): $IElement$Align;
        get translation(): $Vec2;
        get cachedMessage(): string;
        get cachedSize(): $Vec2;
        get alignment(): $IElement$Align;
    }
    export class $BoxStyle implements $Cloneable {
        clone(): $Object;
        static getSprite(arg0: $ResourceLocation_, arg1: number[]): $BoxStyle;
        padding(arg0: $ScreenDirection_): number;
        boxProgressOffset(arg0: $ScreenDirection_): number;
        static getNestedBox(): $BoxStyle;
        static getViewGroup(): $BoxStyle;
        static getTransparent(): $BoxStyle$GradientBorder;
        hasRoundCorner(): boolean;
        borderWidth(): number;
        render(arg0: $GuiGraphics, arg1: $StyledElement, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        static CODEC: $Codec<$BoxStyle>;
        boxProgressColors: $ColorPalette;
        static GRADIENT_BORDER_CODEC: $Codec<$BoxStyle$GradientBorder>;
        static SPRITE_BASE_CODEC: $Codec<$BoxStyle$SpriteBase>;
        constructor(arg0: (number[]) | undefined, arg1: $ColorPalette_, arg2: (number[]) | undefined);
        static get nestedBox(): $BoxStyle;
        static get viewGroup(): $BoxStyle;
        static get transparent(): $BoxStyle$GradientBorder;
    }
    export class $IElement$Align extends $Enum<$IElement$Align> {
        static values(): $IElement$Align[];
        static valueOf(arg0: string): $IElement$Align;
        static CENTER: $IElement$Align;
        static LEFT: $IElement$Align;
        static RIGHT: $IElement$Align;
        static VALUES: $IElement$Align[];
    }
    /**
     * Values that may be interpreted as {@link $IElement$Align}.
     */
    export type $IElement$Align_ = "left" | "right" | "center";
    export class $ITextElement {
    }
    export interface $ITextElement extends $IElement {
        scale(arg0: number): $ITextElement;
        zOffset(arg0: number): $ITextElement;
    }
    export class $ScreenDirection extends $Enum<$ScreenDirection> {
        static values(): $ScreenDirection[];
        static valueOf(arg0: string): $ScreenDirection;
        static fromIndex(arg0: number): $ScreenDirection;
        isVertical(): boolean;
        isHorizontal(): boolean;
        static DOWN: $ScreenDirection;
        static LEFT: $ScreenDirection;
        static RIGHT: $ScreenDirection;
        static VALUES: $List<$ScreenDirection>;
        static UP: $ScreenDirection;
        get vertical(): boolean;
        get horizontal(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $ScreenDirection}.
     */
    export type $ScreenDirection_ = "up" | "down" | "left" | "right";
    export class $ProgressStyle {
        color(arg0: number, arg1: number): $ProgressStyle;
        color(arg0: number): $ProgressStyle;
        direction(): $ScreenDirection;
        direction(arg0: $ScreenDirection_): $ProgressStyle;
        textColor(arg0: number): $ProgressStyle;
        fitContentX(): boolean;
        fitContentX(arg0: boolean): $ProgressStyle;
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $Component_): void;
        overlay(arg0: $IElement): $ProgressStyle;
        fitContentY(arg0: boolean): $ProgressStyle;
        fitContentY(): boolean;
        constructor();
    }
    export class $TooltipRect {
        rect: $Rect2i;
        scale: number;
        expectedRect: $Rect2i;
        constructor();
    }
}
