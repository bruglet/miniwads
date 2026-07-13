import { $Consumer_ } from "@package/java/util/function";
import { $NarratableEntry$NarrationPriority, $NarratableEntry, $NarrationElementOutput } from "@package/net/minecraft/client/gui/narration";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $ScreenRectangle_ } from "@package/net/minecraft/client/gui/navigation";
import { $AbstractWidget, $Renderable } from "@package/net/minecraft/client/gui/components";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $AbstractContainerEventHandler } from "@package/net/minecraft/client/gui/components/events";

declare module "@package/net/minecraft/client/gui/components/tabs" {
    /**
     * Builder class for creating a TabNavigationBar instance.
     */
    export class $TabNavigationBar$Builder {
        /**
         * Builds and returns a new TabNavigationBar instance.
         * 
         * @return a new TabNavigationBar instance.
         */
        build(): $TabNavigationBar;
        /**
         * Adds multiple tabs to the TabNavigationBar.
         * 
         * @return the `Builder` instance.
         */
        addTabs(...tabs: $Tab[]): $TabNavigationBar$Builder;
    }
    export class $TabManager {
        setTabArea(tabArea: $ScreenRectangle_): void;
        setCurrentTab(tab: $Tab, playClickSound: boolean): void;
        getCurrentTab(): $Tab;
        constructor(addWidget: $Consumer_<$AbstractWidget>, removeWidget: $Consumer_<$AbstractWidget>);
        set tabArea(value: $ScreenRectangle_);
    }
    export class $Tab {
    }
    export interface $Tab {
        doLayout(rectangle: $ScreenRectangle_): void;
        visitChildren(consumer: $Consumer_<$AbstractWidget>): void;
        getTabTitle(): $Component;
        get tabTitle(): $Component;
    }
    export class $GridLayoutTab implements $Tab {
        doLayout(rectangle: $ScreenRectangle_): void;
        visitChildren(consumer: $Consumer_<$AbstractWidget>): void;
        getTabTitle(): $Component;
        constructor(title: $Component_);
        get tabTitle(): $Component;
    }
    export class $TabNavigationBar extends $AbstractContainerEventHandler implements $Renderable, $NarratableEntry {
        static builder(tabManager: $TabManager, width: number): $TabNavigationBar$Builder;
        /**
         * Handles key pressed events.
         * 
         * @return `true` if the key press was handled, `false` otherwise.
         */
        keyPressed(keycode: number): boolean;
        /**
         * Arranges the elements within the tabbed layout.
         */
        arrangeElements(): void;
        setWidth(width: number): void;
        /**
         * Updates the narration output with the current narration information.
         */
        updateNarration(narrationElementOutput: $NarrationElementOutput): void;
        /**
         * @return the narration priority
         */
        narrationPriority(): $NarratableEntry$NarrationPriority;
        /**
         * Selects the tab at the specified index.
         */
        selectTab(index: number, playClickSound: boolean): void;
        /**
         * Renders the graphical user interface (GUI) element.
         */
        render(guiGraphics: $GuiGraphics, mouseX: number, mouseY: number, partialTick: number): void;
        /**
         * @return `true` if the GUI element is dragging, `false` otherwise
         */
        isActive(): boolean;
        set width(value: number);
        get active(): boolean;
    }
}
