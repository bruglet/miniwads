import { $Stream } from "@package/java/util/stream";
import { $GlslFunctionNode } from "@package/io/github/ocelot/glslprocessor/api/node/function";
import { $GlslTypeQualifier, $GlslSpecifiedType, $GlslStructSpecifier, $GlslType_ } from "@package/io/github/ocelot/glslprocessor/api/grammar";
import { $Collection_, $List } from "@package/java/util";
import { $GlslNode, $GlslRootNode, $GlslNodeList, $GlslNodeType } from "@package/io/github/ocelot/glslprocessor/api/node";
import { $GlslNodeVisitor } from "@package/io/github/ocelot/glslprocessor/api/visitor";

declare module "@package/io/github/ocelot/glslprocessor/api/node/variable" {
    export class $GlslGetArrayNode implements $GlslNode {
        stream(): $Stream<$GlslNode>;
        getIndex(): $GlslNode;
        visit(arg0: $GlslNodeVisitor): void;
        setIndex(arg0: $GlslNode): $GlslGetArrayNode;
        setExpression(arg0: $GlslNode): $GlslGetArrayNode;
        getExpression(): $GlslNode;
        getNodeType(): $GlslNodeType;
        toList(): $List<$GlslNode>;
        getType(): $GlslSpecifiedType;
        setBody(arg0: $Collection_<$GlslNode>): boolean;
        setBody(...arg0: $GlslNode[]): boolean;
        getBody(): $GlslNodeList;
        toSourceString(): string;
        constructor(arg0: $GlslNode, arg1: $GlslNode);
        get nodeType(): $GlslNodeType;
        get type(): $GlslSpecifiedType;
    }
    export class $GlslVariableNode implements $GlslNode {
        getName(): string;
        stream(): $Stream<$GlslNode>;
        setName(arg0: string): $GlslVariableNode;
        visit(arg0: $GlslNodeVisitor): void;
        getNodeType(): $GlslNodeType;
        toList(): $List<$GlslNode>;
        getType(): $GlslSpecifiedType;
        setBody(arg0: $Collection_<$GlslNode>): boolean;
        setBody(...arg0: $GlslNode[]): boolean;
        getBody(): $GlslNodeList;
        toSourceString(): string;
        constructor(arg0: string);
        get nodeType(): $GlslNodeType;
        get type(): $GlslSpecifiedType;
    }
    export class $GlslStructDeclarationNode implements $GlslRootNode {
        getName(): string;
        stream(): $Stream<$GlslNode>;
        setName(arg0: string): $GlslStructDeclarationNode;
        visit(arg0: $GlslNodeVisitor): void;
        getSpecifiedType(): $GlslSpecifiedType;
        setSpecifiedType(arg0: $GlslSpecifiedType): $GlslStructDeclarationNode;
        getStructSpecifier(): $GlslStructSpecifier;
        getNodeType(): $GlslNodeType;
        isField(): boolean;
        isStruct(): boolean;
        asFunction(): $GlslFunctionNode;
        asStruct(): $GlslStructDeclarationNode;
        isFunction(): boolean;
        asField(): $GlslNewFieldNode;
        isDeclaration(): boolean;
        asDeclaration(): $GlslVariableDeclarationNode;
        toList(): $List<$GlslNode>;
        getType(): $GlslSpecifiedType;
        setBody(arg0: $Collection_<$GlslNode>): boolean;
        setBody(...arg0: $GlslNode[]): boolean;
        getBody(): $GlslNodeList;
        toSourceString(): string;
        constructor(arg0: $GlslSpecifiedType);
        get structSpecifier(): $GlslStructSpecifier;
        get nodeType(): $GlslNodeType;
        get field(): boolean;
        get struct(): boolean;
        get function(): boolean;
        get declaration(): boolean;
        get type(): $GlslSpecifiedType;
    }
    export class $GlslGetFieldNode implements $GlslNode {
        stream(): $Stream<$GlslNode>;
        visit(arg0: $GlslNodeVisitor): void;
        setExpression(arg0: $GlslNode): $GlslGetFieldNode;
        getExpression(): $GlslNode;
        getFieldSelection(): string;
        setFieldSelection(arg0: string): $GlslGetFieldNode;
        getNodeType(): $GlslNodeType;
        toList(): $List<$GlslNode>;
        getType(): $GlslSpecifiedType;
        setBody(arg0: $Collection_<$GlslNode>): boolean;
        setBody(...arg0: $GlslNode[]): boolean;
        getBody(): $GlslNodeList;
        toSourceString(): string;
        constructor(arg0: $GlslNode, arg1: string);
        get nodeType(): $GlslNodeType;
        get type(): $GlslSpecifiedType;
    }
    export class $GlslNewFieldNode implements $GlslRootNode {
        getName(): string;
        stream(): $Stream<$GlslNode>;
        setName(arg0: string): $GlslNewFieldNode;
        getType(): $GlslSpecifiedType;
        visit(arg0: $GlslNodeVisitor): void;
        setType(arg0: $GlslType_): $GlslNewFieldNode;
        setInitializer(arg0: $GlslNode): $GlslNewFieldNode;
        getInitializer(): $GlslNode;
        getNodeType(): $GlslNodeType;
        isField(): boolean;
        isStruct(): boolean;
        asFunction(): $GlslFunctionNode;
        asStruct(): $GlslStructDeclarationNode;
        isFunction(): boolean;
        asField(): $GlslNewFieldNode;
        isDeclaration(): boolean;
        asDeclaration(): $GlslVariableDeclarationNode;
        toList(): $List<$GlslNode>;
        setBody(arg0: $Collection_<$GlslNode>): boolean;
        setBody(...arg0: $GlslNode[]): boolean;
        getBody(): $GlslNodeList;
        toSourceString(): string;
        constructor(arg0: $GlslType_, arg1: string, arg2: $GlslNode);
        get nodeType(): $GlslNodeType;
        get field(): boolean;
        get struct(): boolean;
        get function(): boolean;
        get declaration(): boolean;
    }
    export class $GlslVariableDeclarationNode implements $GlslRootNode {
        getName(): string;
        stream(): $Stream<$GlslNode>;
        setName(arg0: string): $GlslRootNode;
        visit(arg0: $GlslNodeVisitor): void;
        getTypeQualifiers(): $List<$GlslTypeQualifier>;
        getNames(): $List<string>;
        getNodeType(): $GlslNodeType;
        isField(): boolean;
        isStruct(): boolean;
        asFunction(): $GlslFunctionNode;
        asStruct(): $GlslStructDeclarationNode;
        isFunction(): boolean;
        asField(): $GlslNewFieldNode;
        isDeclaration(): boolean;
        asDeclaration(): $GlslVariableDeclarationNode;
        toList(): $List<$GlslNode>;
        getType(): $GlslSpecifiedType;
        setBody(arg0: $Collection_<$GlslNode>): boolean;
        setBody(...arg0: $GlslNode[]): boolean;
        getBody(): $GlslNodeList;
        toSourceString(): string;
        constructor(arg0: $Collection_<$GlslTypeQualifier>, arg1: $Collection_<string>);
        get typeQualifiers(): $List<$GlslTypeQualifier>;
        get names(): $List<string>;
        get nodeType(): $GlslNodeType;
        get field(): boolean;
        get struct(): boolean;
        get function(): boolean;
        get declaration(): boolean;
        get type(): $GlslSpecifiedType;
    }
}
