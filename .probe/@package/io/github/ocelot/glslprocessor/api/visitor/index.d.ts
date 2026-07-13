import { $GlslVariableDeclarationNode, $GlslStructDeclarationNode, $GlslGetFieldNode, $GlslNewFieldNode, $GlslGetArrayNode, $GlslVariableNode } from "@package/io/github/ocelot/glslprocessor/api/node/variable";
import { $GlslPrimitiveConstructorNode, $GlslInvokeFunctionNode } from "@package/io/github/ocelot/glslprocessor/api/node/function";
import { $GlslConstantNode } from "@package/io/github/ocelot/glslprocessor/api/node/constant";
import { $GlslJumpNode_, $GlslCaseLabelNode, $GlslSwitchNode, $GlslIfNode, $GlslForLoopNode, $GlslWhileLoopNode, $GlslReturnNode } from "@package/io/github/ocelot/glslprocessor/api/node/branch";
import { $GlslUnaryNode, $GlslAssignmentNode, $GlslPrecisionNode, $GlslCompareNode, $GlslBitwiseNode, $GlslConditionalNode, $GlslOperationNode } from "@package/io/github/ocelot/glslprocessor/api/node/expression";

declare module "@package/io/github/ocelot/glslprocessor/api/visitor" {
    export class $GlslNodeVisitor {
        visitConstant(arg0: $GlslConstantNode): void;
        visitIf(arg0: $GlslIfNode): $GlslIfVisitor;
        visitUnary(arg0: $GlslUnaryNode): void;
        visitJump(arg0: $GlslJumpNode_): void;
        visitForLoop(arg0: $GlslForLoopNode): $GlslNodeVisitor;
        visitCompare(arg0: $GlslCompareNode): void;
        visitVariableDeclaration(arg0: $GlslVariableDeclarationNode): void;
        visitVariable(arg0: $GlslVariableNode): void;
        visitGetField(arg0: $GlslGetFieldNode): void;
        visitStructDeclaration(arg0: $GlslStructDeclarationNode): void;
        visitGetArray(arg0: $GlslGetArrayNode): void;
        visitSwitch(arg0: $GlslSwitchNode): $GlslSwitchVisitor;
        visitNewField(arg0: $GlslNewFieldNode): void;
        visitWhileLoopEnd(arg0: $GlslWhileLoopNode): void;
        visitReturn(arg0: $GlslReturnNode): void;
        visitPrimitiveConstructor(arg0: $GlslPrimitiveConstructorNode): void;
        visitWhileLoop(arg0: $GlslWhileLoopNode): $GlslNodeVisitor;
        visitPrecision(arg0: $GlslPrecisionNode): void;
        visitCondition(arg0: $GlslConditionalNode): void;
        visitForLoopEnd(arg0: $GlslForLoopNode): void;
        visitBitwise(arg0: $GlslBitwiseNode): $GlslBitwiseVisitor;
        visitFunctionInvocation(arg0: $GlslInvokeFunctionNode): $GlslInvokeVisitor;
        visitAssign(arg0: $GlslAssignmentNode): void;
        visitOperation(arg0: $GlslOperationNode): void;
        constructor();
        constructor(arg0: $GlslNodeVisitor);
    }
    export class $GlslSwitchVisitor {
        visitSwitchEnd(arg0: $GlslSwitchNode): void;
        visitLabel(arg0: $GlslCaseLabelNode): $GlslNodeVisitor;
        constructor();
        constructor(arg0: $GlslSwitchVisitor);
    }
    export class $GlslBitwiseVisitor {
        visitNode(arg0: number): $GlslNodeVisitor;
        visitBitwiseExpressionEnd(arg0: $GlslBitwiseNode): void;
        constructor();
        constructor(arg0: $GlslBitwiseVisitor);
    }
    export class $GlslInvokeVisitor {
        visitInvokeEnd(arg0: $GlslInvokeFunctionNode): void;
        visitHeader(): void;
        visitParameter(arg0: number): $GlslNodeVisitor;
        constructor();
        constructor(arg0: $GlslInvokeVisitor);
    }
    export class $GlslIfVisitor {
        visitIf(): $GlslNodeVisitor;
        visitIfEnd(arg0: $GlslIfNode): void;
        visitElse(): $GlslNodeVisitor;
        constructor();
        constructor(arg0: $GlslIfVisitor);
    }
}
