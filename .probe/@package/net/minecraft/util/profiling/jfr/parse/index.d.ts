import { $Instant, $Duration, $Duration_ } from "@package/java/time";
import { $Pair } from "@package/com/mojang/datafixers/util";
import { $Path_ } from "@package/java/nio/file";
import { $ChunkStatus } from "@package/net/minecraft/world/level/chunk/status";
import { $Record } from "@package/java/lang";
import { $List, $List_ } from "@package/java/util";
import { $TickTimeStat, $TickTimeStat_, $GcHeapStat$Summary, $FileIOStat$Summary, $ThreadAllocationStat$Summary, $PacketIdentification_, $GcHeapStat$Summary_, $IoSummary$CountAndSize, $ChunkGenStat, $CpuLoadStat, $ThreadAllocationStat$Summary_, $ChunkIdentification_, $FileIOStat$Summary_, $ChunkGenStat_, $ChunkIdentification, $CpuLoadStat_, $PacketIdentification, $TimedStatSummary, $IoSummary } from "@package/net/minecraft/util/profiling/jfr/stats";

declare module "@package/net/minecraft/util/profiling/jfr/parse" {
    export class $JfrStatsParser {
        static parse(file: $Path_): $JfrStatsResult;
    }
    export class $JfrStatsResult extends $Record {
        asJson(): string;
        recordingDuration(): $Duration;
        chunkGenSummary(): $List<$Pair<$ChunkStatus, $TimedStatSummary<$ChunkGenStat>>>;
        threadAllocationSummary(): $ThreadAllocationStat$Summary;
        recordingStarted(): $Instant;
        worldCreationDuration(): $Duration;
        cpuLoadStats(): $List<$CpuLoadStat>;
        heapSummary(): $GcHeapStat$Summary;
        recordingEnded(): $Instant;
        writtenChunks(): $IoSummary<$ChunkIdentification>;
        receivedPacketsSummary(): $IoSummary<$PacketIdentification>;
        sentPacketsSummary(): $IoSummary<$PacketIdentification>;
        fileReads(): $FileIOStat$Summary;
        readChunks(): $IoSummary<$ChunkIdentification>;
        tickTimes(): $List<$TickTimeStat>;
        fileWrites(): $FileIOStat$Summary;
        chunkGenStats(): $List<$ChunkGenStat>;
        constructor(arg0: $Instant, arg1: $Instant, arg2: $Duration_, arg3: $Duration_ | null, arg4: $List_<$TickTimeStat_>, arg5: $List_<$CpuLoadStat_>, arg6: $GcHeapStat$Summary_, arg7: $ThreadAllocationStat$Summary_, arg8: $IoSummary<$PacketIdentification_>, arg9: $IoSummary<$PacketIdentification_>, arg10: $IoSummary<$ChunkIdentification_>, arg11: $IoSummary<$ChunkIdentification_>, arg12: $FileIOStat$Summary_, arg13: $FileIOStat$Summary_, arg14: $List_<$ChunkGenStat_>);
    }
    export class $JfrStatsParser$MutableCountAndSize {
        increment(increment: number): void;
        toCountAndSize(): $IoSummary$CountAndSize;
        constructor();
    }
}
