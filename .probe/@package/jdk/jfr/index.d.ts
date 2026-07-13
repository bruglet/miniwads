import { $Annotation } from "@package/java/lang/annotation";
import { $Event as $Event$1 } from "@package/jdk/internal/event";
import { $List_, $Map_, $List } from "@package/java/util";
import { $Object, $Class } from "@package/java/lang";
export * as consumer from "@package/jdk/jfr/consumer";

declare module "@package/jdk/jfr" {
    export class $Event extends $Event$1 {
    }
    export class $AnnotationElement {
        getValue(arg0: string): $Object;
        getTypeName(): string;
        getAnnotation<A>(arg0: $Class<$Annotation>): A;
        hasValue(arg0: string): boolean;
        getTypeId(): number;
        getAnnotationElements(): $List<$AnnotationElement>;
        getValueDescriptors(): $List<$ValueDescriptor>;
        getValues(): $List<$Object>;
        constructor(arg0: $Class<$Annotation>);
        constructor(arg0: $Class<$Annotation>, arg1: $Object);
        constructor(arg0: $Class<$Annotation>, arg1: $Map_<string, $Object>);
        get typeName(): string;
        get typeId(): number;
        get annotationElements(): $List<$AnnotationElement>;
        get valueDescriptors(): $List<$ValueDescriptor>;
        get values(): $List<$Object>;
    }
    export class $ValueDescriptor {
        getName(): string;
        isArray(): boolean;
        getTypeName(): string;
        getFields(): $List<$ValueDescriptor>;
        getAnnotation<A extends $Annotation>(arg0: $Class<A>): A;
        getLabel(): string;
        getTypeId(): number;
        getAnnotationElements(): $List<$AnnotationElement>;
        getContentType(): string;
        getDescription(): string;
        constructor(arg0: $Class<never>, arg1: string, arg2: $List_<$AnnotationElement>);
        constructor(arg0: $Class<never>, arg1: string);
        get name(): string;
        get array(): boolean;
        get typeName(): string;
        get fields(): $List<$ValueDescriptor>;
        get label(): string;
        get typeId(): number;
        get annotationElements(): $List<$AnnotationElement>;
        get contentType(): string;
        get description(): string;
    }
    export class $EventType {
        getName(): string;
        getFields(): $List<$ValueDescriptor>;
        getField(arg0: string): $ValueDescriptor;
        getAnnotation<A extends $Annotation>(arg0: $Class<A>): A;
        isEnabled(): boolean;
        getId(): number;
        getLabel(): string;
        getAnnotationElements(): $List<$AnnotationElement>;
        static getEventType(arg0: $Class<$Event>): $EventType;
        getDescription(): string;
        getCategoryNames(): $List<string>;
        getSettingDescriptors(): $List<$SettingDescriptor>;
        get name(): string;
        get fields(): $List<$ValueDescriptor>;
        get enabled(): boolean;
        get id(): number;
        get label(): string;
        get annotationElements(): $List<$AnnotationElement>;
        get description(): string;
        get categoryNames(): $List<string>;
        get settingDescriptors(): $List<$SettingDescriptor>;
    }
    export class $SettingDescriptor {
        getName(): string;
        getTypeName(): string;
        getAnnotation<A extends $Annotation>(arg0: $Class<A>): A;
        getDefaultValue(): string;
        getLabel(): string;
        getTypeId(): number;
        getAnnotationElements(): $List<$AnnotationElement>;
        getContentType(): string;
        getDescription(): string;
        get name(): string;
        get typeName(): string;
        get defaultValue(): string;
        get label(): string;
        get typeId(): number;
        get annotationElements(): $List<$AnnotationElement>;
        get contentType(): string;
        get description(): string;
    }
}
