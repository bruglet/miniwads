
declare module "@package/org/apache/maven/artifact/handler" {
    export class $ArtifactHandler {
        static ROLE: string;
    }
    export interface $ArtifactHandler {
        getLanguage(): string;
        getExtension(): string;
        getDirectory(): string;
        getClassifier(): string;
        isAddedToClasspath(): boolean;
        isIncludesDependencies(): boolean;
        getPackaging(): string;
        get language(): string;
        get extension(): string;
        get directory(): string;
        get classifier(): string;
        get addedToClasspath(): boolean;
        get includesDependencies(): boolean;
        get packaging(): string;
    }
}
