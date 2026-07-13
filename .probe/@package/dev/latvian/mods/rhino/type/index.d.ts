import { $Supplier_ } from "@package/java/util/function";
import { $TypeWrapperFactory } from "@package/dev/latvian/mods/rhino/util/wrap";
import { $Type, $TypeVariable } from "@package/java/lang/reflect";
import { $Record, $StringBuilder, $Object, $Class } from "@package/java/lang";
import { $List, $Map_, $Map, $Set, $Collection_, $List_ } from "@package/java/util";

declare module "@package/dev/latvian/mods/rhino/type" {
    export class $JSFixedArrayTypeInfo extends $Record implements $TypeInfo {
        append(arg0: $TypeStringContext, arg1: $StringBuilder): void;
        types(): $List<$JSOptionalParam>;
        asClass(): $Class<never>;
        collectContainedComponentClasses(arg0: $Collection_<$Class<never>>): void;
        signature(): string;
        newArray(arg0: number): $Object;
        componentType(): $TypeInfo;
        isPrimitive(): boolean;
        enumConstants(): $List<$Object>;
        is(arg0: $TypeInfo_): boolean;
        param(arg0: number): $TypeInfo;
        isVoid(): boolean;
        or(arg0: $TypeInfo_): $TypeInfo;
        asArray(): $TypeInfo;
        isCharacter(): boolean;
        isFloat(): boolean;
        isInt(): boolean;
        isShort(): boolean;
        isLong(): boolean;
        isDouble(): boolean;
        isByte(): boolean;
        isFunctionalInterface(): boolean;
        createDefaultValue(): $Object;
        consolidate(arg0: $Map_<$VariableTypeInfo, $TypeInfo_>): $TypeInfo;
        shouldConvert(): boolean;
        withParams(...arg0: $TypeInfo_[]): $TypeInfo;
        getContainedComponentClasses(): $Set<$Class<never>>;
        isBoolean(): boolean;
        recordComponents(): $Map<string, $RecordTypeInfo$Component>;
        constructor(types: $List_<$JSOptionalParam_>);
        get primitive(): boolean;
        get void(): boolean;
        get character(): boolean;
        get float(): boolean;
        get int(): boolean;
        get short(): boolean;
        get long(): boolean;
        get double(): boolean;
        get byte(): boolean;
        get functionalInterface(): boolean;
        get containedComponentClasses(): $Set<$Class<never>>;
        get boolean(): boolean;
    }
    export class $RecordTypeInfo extends $ClassTypeInfo implements $TypeWrapperFactory<$Object> {
        wrap(arg1: $Object, arg2: $TypeInfo_): $Object;
        getData(): $RecordTypeInfo$Data;
        createInstance(arg1: $Map_<never, never>): $Object;
        createInstance(...arg1: $Object[]): $Object;
        static setGlobalDefaultValue<T>(arg0: $Class<T>, arg1: T): void;
        createCombinedType(...arg0: $TypeInfo_[]): $TypeInfo;
        getArrayTypeInfo(): $JSFixedArrayTypeInfo;
        getObjectTypeInfo(): $JSObjectTypeInfo;
        get data(): $RecordTypeInfo$Data;
        get arrayTypeInfo(): $JSFixedArrayTypeInfo;
        get objectTypeInfo(): $JSObjectTypeInfo;
    }
    export class $EnumTypeInfo extends $ClassTypeInfo implements $TypeWrapperFactory<$Object> {
        static getName(arg0: $Object): string;
        wrap(arg1: $Object, arg2: $TypeInfo_): $Object;
    }
    export class $JSObjectTypeInfo extends $Record implements $TypeInfo {
        append(arg0: $TypeStringContext, arg1: $StringBuilder): void;
        static of(...arg0: $JSOptionalParam_[]): $JSObjectTypeInfo;
        static of(arg0: $JSOptionalParam_, arg1: $JSOptionalParam_): $JSObjectTypeInfo;
        static of(arg0: $JSOptionalParam_): $JSObjectTypeInfo;
        fields(): $List<$JSOptionalParam>;
        asClass(): $Class<never>;
        collectContainedComponentClasses(arg0: $Collection_<$Class<never>>): void;
        signature(): string;
        newArray(arg0: number): $Object;
        componentType(): $TypeInfo;
        isPrimitive(): boolean;
        enumConstants(): $List<$Object>;
        is(arg0: $TypeInfo_): boolean;
        param(arg0: number): $TypeInfo;
        isVoid(): boolean;
        or(arg0: $TypeInfo_): $TypeInfo;
        asArray(): $TypeInfo;
        isCharacter(): boolean;
        isFloat(): boolean;
        isInt(): boolean;
        isShort(): boolean;
        isLong(): boolean;
        isDouble(): boolean;
        isByte(): boolean;
        isFunctionalInterface(): boolean;
        createDefaultValue(): $Object;
        consolidate(arg0: $Map_<$VariableTypeInfo, $TypeInfo_>): $TypeInfo;
        shouldConvert(): boolean;
        withParams(...arg0: $TypeInfo_[]): $TypeInfo;
        getContainedComponentClasses(): $Set<$Class<never>>;
        isBoolean(): boolean;
        recordComponents(): $Map<string, $RecordTypeInfo$Component>;
        constructor(fields: $List_<$JSOptionalParam_>);
        get primitive(): boolean;
        get void(): boolean;
        get character(): boolean;
        get float(): boolean;
        get int(): boolean;
        get short(): boolean;
        get long(): boolean;
        get double(): boolean;
        get byte(): boolean;
        get functionalInterface(): boolean;
        get containedComponentClasses(): $Set<$Class<never>>;
        get boolean(): boolean;
    }
    export class $JSOptionalParam extends $Record {
        name(): string;
        type(): $TypeInfo;
        append(arg0: $TypeStringContext, arg1: $StringBuilder): void;
        optional(): boolean;
        constructor(arg0: string, arg1: $TypeInfo_);
        constructor(name: string, type: $TypeInfo_, optional: boolean);
    }
    export class $TypeStringContext {
        static DEFAULT: $TypeStringContext;
    }
    export interface $TypeStringContext {
        toString(arg0: $TypeInfo_): string;
        append(arg0: $StringBuilder, arg1: $TypeInfo_): void;
        appendClassName(arg0: $StringBuilder, arg1: $ClassTypeInfo): void;
        appendSpace(arg0: $StringBuilder): void;
    }
    export class $RecordTypeInfo$Component extends $Record {
        index(): number;
        name(): string;
        type(): $TypeInfo;
        constructor(index: number, name: string, type: $TypeInfo_);
    }
    export class $VariableTypeInfo extends $TypeInfoBase {
        getName(): string;
        getBounds(): $TypeInfo[];
        getMainBound(): $TypeInfo;
        get name(): string;
        get bounds(): $TypeInfo[];
        get mainBound(): $TypeInfo;
    }
    export class $TypeInfo {
        static of(arg0: $Type): $TypeInfo;
        static of(arg0: $TypeVariable<never>): $VariableTypeInfo;
        static of(arg0: $Class<never>): $TypeInfo;
        static ofArray(arg0: $Type[]): $TypeInfo[];
        static safeOf(arg0: $Supplier_<$Type>): $TypeInfo;
        static safeOfArray(arg0: $Supplier_<$Type[]>): $TypeInfo[];
        static PRIMITIVE_INT_ARRAY: $TypeInfo;
        static PRIMITIVE_VOID: $TypeInfo;
        static PRIMITIVE_DOUBLE_ARRAY: $TypeInfo;
        static FLOAT: $TypeInfo;
        static PRIMITIVE_BYTE: $TypeInfo;
        static PRIMITIVE_LONG_ARRAY: $TypeInfo;
        static PRIMITIVE_FLOAT_ARRAY: $TypeInfo;
        static RAW_ENUM_SET: $TypeInfo;
        static EMPTY_ARRAY: $TypeInfo[];
        static PRIMITIVE_BOOLEAN_ARRAY: $TypeInfo;
        static PRIMITIVE_BYTE_ARRAY: $TypeInfo;
        static RUNNABLE: $TypeInfo;
        static CLASS: $TypeInfo;
        static PRIMITIVE_FLOAT: $TypeInfo;
        static CONTEXT: $TypeInfo;
        static INT: $TypeInfo;
        static BYTE: $TypeInfo;
        static PRIMITIVE_BOOLEAN: $TypeInfo;
        static PRIMITIVE_DOUBLE: $TypeInfo;
        static PRIMITIVE_SHORT: $TypeInfo;
        static CHARACTER: $TypeInfo;
        static DOUBLE: $TypeInfo;
        static NONE: $TypeInfo;
        static RAW_LIST: $TypeInfo;
        static LONG: $TypeInfo;
        static NUMBER: $TypeInfo;
        static SCRIPTABLE: $TypeInfo;
        static PRIMITIVE_CHARACTER_ARRAY: $TypeInfo;
        static RAW_MAP: $TypeInfo;
        static RAW_FUNCTION: $TypeInfo;
        static RAW_PREDICATE: $TypeInfo;
        static RAW_SET: $TypeInfo;
        static OBJECT: $TypeInfo;
        static RAW_CONSUMER: $TypeInfo;
        static BOOLEAN: $TypeInfo;
        static SHORT: $TypeInfo;
        static STRING_ARRAY: $TypeInfo;
        static DATE: $TypeInfo;
        static PRIMITIVE_CHARACTER: $TypeInfo;
        static RAW_OPTIONAL: $TypeInfo;
        static RAW_SUPPLIER: $TypeInfo;
        static PRIMITIVE_SHORT_ARRAY: $TypeInfo;
        static STRING: $TypeInfo;
        static PRIMITIVE_INT: $TypeInfo;
        static OBJECT_ARRAY: $TypeInfo;
        static VOID: $TypeInfo;
        static PRIMITIVE_LONG: $TypeInfo;
    }
    export interface $TypeInfo {
        signature(): string;
        append(arg0: $TypeStringContext, arg1: $StringBuilder): void;
        newArray(arg0: number): $Object;
        componentType(): $TypeInfo;
        isPrimitive(): boolean;
        enumConstants(): $List<$Object>;
        is(arg0: $TypeInfo_): boolean;
        param(arg0: number): $TypeInfo;
        isVoid(): boolean;
        or(arg0: $TypeInfo_): $TypeInfo;
        asArray(): $TypeInfo;
        isCharacter(): boolean;
        isFloat(): boolean;
        isInt(): boolean;
        asClass(): $Class<never>;
        isShort(): boolean;
        isLong(): boolean;
        isDouble(): boolean;
        isByte(): boolean;
        isFunctionalInterface(): boolean;
        createDefaultValue(): $Object;
        consolidate(arg0: $Map_<$VariableTypeInfo, $TypeInfo_>): $TypeInfo;
        shouldConvert(): boolean;
        withParams(...arg0: $TypeInfo_[]): $TypeInfo;
        collectContainedComponentClasses(arg0: $Collection_<$Class<never>>): void;
        getContainedComponentClasses(): $Set<$Class<never>>;
        isBoolean(): boolean;
        recordComponents(): $Map<string, $RecordTypeInfo$Component>;
        get primitive(): boolean;
        get void(): boolean;
        get character(): boolean;
        get float(): boolean;
        get int(): boolean;
        get short(): boolean;
        get long(): boolean;
        get double(): boolean;
        get byte(): boolean;
        get functionalInterface(): boolean;
        get containedComponentClasses(): $Set<$Class<never>>;
        get boolean(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $TypeInfo}.
     */
    export type $TypeInfo_ = (() => $Class<never>);
    export class $ClassTypeInfo extends $TypeInfoBase {
    }
    export class $TypeInfoBase implements $TypeInfo {
        newArray(arg0: number): $Object;
        asArray(): $TypeInfo;
        signature(): string;
        append(arg0: $TypeStringContext, arg1: $StringBuilder): void;
        componentType(): $TypeInfo;
        isPrimitive(): boolean;
        enumConstants(): $List<$Object>;
        is(arg0: $TypeInfo_): boolean;
        param(arg0: number): $TypeInfo;
        isVoid(): boolean;
        or(arg0: $TypeInfo_): $TypeInfo;
        isCharacter(): boolean;
        isFloat(): boolean;
        isInt(): boolean;
        isShort(): boolean;
        isLong(): boolean;
        isDouble(): boolean;
        isByte(): boolean;
        isFunctionalInterface(): boolean;
        createDefaultValue(): $Object;
        consolidate(arg0: $Map_<$VariableTypeInfo, $TypeInfo_>): $TypeInfo;
        shouldConvert(): boolean;
        withParams(...arg0: $TypeInfo_[]): $TypeInfo;
        collectContainedComponentClasses(arg0: $Collection_<$Class<never>>): void;
        getContainedComponentClasses(): $Set<$Class<never>>;
        isBoolean(): boolean;
        recordComponents(): $Map<string, $RecordTypeInfo$Component>;
        constructor();
        get primitive(): boolean;
        get void(): boolean;
        get character(): boolean;
        get float(): boolean;
        get int(): boolean;
        get short(): boolean;
        get long(): boolean;
        get double(): boolean;
        get byte(): boolean;
        get functionalInterface(): boolean;
        get containedComponentClasses(): $Set<$Class<never>>;
        get boolean(): boolean;
    }
    export class $RecordTypeInfo$Data extends $Record {
        defaultArguments(): $Object[];
        components(): $RecordTypeInfo$Component[];
        componentMap(): $Map<string, $RecordTypeInfo$Component>;
        constructor(components: $RecordTypeInfo$Component_[], componentMap: $Map_<string, $RecordTypeInfo$Component_>, defaultArguments: $Object[]);
    }
}
