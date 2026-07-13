import { $InvocationHandler, $Method } from "@package/java/lang/reflect";
import { $Logger } from "@package/org/apache/logging/log4j";
import { $Set } from "@package/java/util";
import { $Object, $Class } from "@package/java/lang";
import { $TargetedEventHandler } from "@package/dev/latvian/mods/kubejs/event";

declare module "@package/pie/ilikepiefoo/util" {
    export class $EventAdapter<T> implements $InvocationHandler {
        invoke(arg0: $Object, arg1: $Method, arg2: $Object[]): $Object;
        handler: T;
        eventClass: $Class<T>;
        static LOG: $Logger;
        handlers: $TargetedEventHandler<string>[];
        name: string;
        customMethods: $Set<$Method>;
        constructor(arg0: $Class<T>, arg1: string, ...arg2: $TargetedEventHandler<string>[]);
    }
    export class $ReflectionUtils$Pair<A, B> {
        getA(): A;
        getB(): B;
        a: A;
        b: B;
        constructor(arg0: A, arg1: B);
    }
    export class $ReflectionUtils {
        static retrieveEventClass<T>(arg0: $Class<never>, arg1: string, arg2: $Class<T>): $ReflectionUtils$Pair<$Class<never>, T>;
        constructor();
    }
}
