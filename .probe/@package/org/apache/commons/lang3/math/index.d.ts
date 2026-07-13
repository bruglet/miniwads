import { $Number, $Comparable } from "@package/java/lang";

declare module "@package/org/apache/commons/lang3/math" {
    export class $Fraction extends $Number implements $Comparable<$Fraction> {
        abs(): $Fraction;
        pow(arg0: number): $Fraction;
        compareTo(arg0: $Fraction): number;
        add(arg0: $Fraction): $Fraction;
        reduce(): $Fraction;
        negate(): $Fraction;
        subtract(arg0: $Fraction): $Fraction;
        getDenominator(): number;
        getNumerator(): number;
        static getFraction(arg0: number, arg1: number, arg2: number): $Fraction;
        static getFraction(arg0: number): $Fraction;
        static getFraction(arg0: number, arg1: number): $Fraction;
        static getFraction(arg0: string): $Fraction;
        getProperWhole(): number;
        static getReducedFraction(arg0: number, arg1: number): $Fraction;
        getProperNumerator(): number;
        toProperString(): string;
        divideBy(arg0: $Fraction): $Fraction;
        multiplyBy(arg0: $Fraction): $Fraction;
        invert(): $Fraction;
        static FOUR_FIFTHS: $Fraction;
        static ZERO: $Fraction;
        static ONE_HALF: $Fraction;
        static TWO_QUARTERS: $Fraction;
        static THREE_FIFTHS: $Fraction;
        static ONE: $Fraction;
        static ONE_QUARTER: $Fraction;
        static TWO_THIRDS: $Fraction;
        static THREE_QUARTERS: $Fraction;
        static ONE_THIRD: $Fraction;
        static ONE_FIFTH: $Fraction;
        static TWO_FIFTHS: $Fraction;
        get denominator(): number;
        get numerator(): number;
        get properWhole(): number;
        get properNumerator(): number;
    }
}
