import { $StructureTemplate } from "@package/net/minecraft/world/level/levelgen/structure/templatesystem";
import { $Record } from "@package/java/lang";
import { $UUID_, $List_, $UUID, $List } from "@package/java/util";
import { $Quaterniond, $Vector3d } from "@package/org/joml";

declare module "@package/dev/ryanhcode/sable/neoforge/mixinterface/compatibility/create/schematics" {
    export class $StructureTemplateExtension {
    }
    export interface $StructureTemplateExtension {
        sable$getSubLevels(): $List<$StructureTemplateExtension$SubLevelTemplate>;
    }
    /**
     * Values that may be interpreted as {@link $StructureTemplateExtension}.
     */
    export type $StructureTemplateExtension_ = (() => $List_<$StructureTemplateExtension$SubLevelTemplate_>);
    export class $StructureTemplateExtension$SubLevelTemplate extends $Record {
        position(): $Vector3d;
        orientation(): $Quaterniond;
        uuid(): $UUID;
        template(): $StructureTemplate;
        constructor(uuid: $UUID_, position: $Vector3d, orientation: $Quaterniond, template: $StructureTemplate);
    }
}
