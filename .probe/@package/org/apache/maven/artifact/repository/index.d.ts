import { $Proxy } from "@package/org/apache/maven/repository";
import { $ArtifactRepositoryLayout } from "@package/org/apache/maven/artifact/repository/layout";
import { $Date, $List_, $List } from "@package/java/util";
import { $Artifact } from "@package/org/apache/maven/artifact";
import { $ArtifactMetadata } from "@package/org/apache/maven/artifact/metadata";
export * as layout from "@package/org/apache/maven/artifact/repository/layout";

declare module "@package/org/apache/maven/artifact/repository" {
    export class $ArtifactRepositoryPolicy {
        merge(arg0: $ArtifactRepositoryPolicy): void;
        isEnabled(): boolean;
        setUpdatePolicy(arg0: string): void;
        getUpdatePolicy(): string;
        setEnabled(arg0: boolean): void;
        getChecksumPolicy(): string;
        setChecksumPolicy(arg0: string): void;
        checkOutOfDate(arg0: $Date): boolean;
        static CHECKSUM_POLICY_IGNORE: string;
        static UPDATE_POLICY_DAILY: string;
        static CHECKSUM_POLICY_FAIL: string;
        static UPDATE_POLICY_NEVER: string;
        static CHECKSUM_POLICY_WARN: string;
        static UPDATE_POLICY_INTERVAL: string;
        static UPDATE_POLICY_ALWAYS: string;
        constructor(arg0: boolean, arg1: string, arg2: string);
        constructor(arg0: $ArtifactRepositoryPolicy);
        constructor();
    }
    export class $Authentication {
        getPrivateKey(): string;
        setUsername(arg0: string): void;
        getUsername(): string;
        getPassword(): string;
        setPassword(arg0: string): void;
        setPrivateKey(arg0: string): void;
        setPassphrase(arg0: string): void;
        getPassphrase(): string;
        constructor(arg0: string, arg1: string);
    }
    export class $ArtifactRepository {
    }
    export interface $ArtifactRepository {
        getKey(): string;
        find(arg0: $Artifact): $Artifact;
        getId(): string;
        getProtocol(): string;
        getProxy(): $Proxy;
        isBlocked(): boolean;
        setProxy(arg0: $Proxy): void;
        pathOfLocalRepositoryMetadata(arg0: $ArtifactMetadata, arg1: $ArtifactRepository): string;
        pathOfRemoteRepositoryMetadata(arg0: $ArtifactMetadata): string;
        getUrl(): string;
        getLayout(): $ArtifactRepositoryLayout;
        setLayout(arg0: $ArtifactRepositoryLayout): void;
        setId(arg0: string): void;
        setBlocked(arg0: boolean): void;
        getSnapshots(): $ArtifactRepositoryPolicy;
        getReleases(): $ArtifactRepositoryPolicy;
        /**
         * @deprecated
         */
        setBlacklisted(arg0: boolean): void;
        setAuthentication(arg0: $Authentication): void;
        getMirroredRepositories(): $List<$ArtifactRepository>;
        getAuthentication(): $Authentication;
        setSnapshotUpdatePolicy(arg0: $ArtifactRepositoryPolicy): void;
        /**
         * @deprecated
         */
        isUniqueVersion(): boolean;
        /**
         * @deprecated
         */
        isBlacklisted(): boolean;
        findVersions(arg0: $Artifact): $List<string>;
        isProjectAware(): boolean;
        setMirroredRepositories(arg0: $List_<$ArtifactRepository>): void;
        setReleaseUpdatePolicy(arg0: $ArtifactRepositoryPolicy): void;
        setUrl(arg0: string): void;
        getBasedir(): string;
        pathOf(arg0: $Artifact): string;
        get key(): string;
        get protocol(): string;
        get snapshots(): $ArtifactRepositoryPolicy;
        get releases(): $ArtifactRepositoryPolicy;
        set snapshotUpdatePolicy(value: $ArtifactRepositoryPolicy);
        get uniqueVersion(): boolean;
        get projectAware(): boolean;
        set releaseUpdatePolicy(value: $ArtifactRepositoryPolicy);
        get basedir(): string;
    }
}
