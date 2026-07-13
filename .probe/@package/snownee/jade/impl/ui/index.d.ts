import { $IElement, $BoxStyle } from "@package/snownee/jade/api/ui";

declare module "@package/snownee/jade/impl/ui" {
    export class $StyledElement {
    }
    export interface $StyledElement extends $IElement {
        getStyle(): $BoxStyle;
        getIcon(): $IElement;
        get style(): $BoxStyle;
        get icon(): $IElement;
    }
}
