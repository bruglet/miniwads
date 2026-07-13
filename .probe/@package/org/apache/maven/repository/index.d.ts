export * as legacy from "@package/org/apache/maven/repository/legacy";

declare module "@package/org/apache/maven/repository" {
    export class $Proxy {
        getHost(): string;
        getPort(): number;
        getProtocol(): string;
        setHost(arg0: string): void;
        setPort(arg0: number): void;
        getPassword(): string;
        getUserName(): string;
        setPassword(arg0: string): void;
        setProtocol(arg0: string): void;
        setUserName(arg0: string): void;
        getNonProxyHosts(): string;
        setNonProxyHosts(arg0: string): void;
        getNtlmHost(): string;
        setNtlmDomain(arg0: string): void;
        setNtlmHost(arg0: string): void;
        getNtlmDomain(): string;
        static PROXY_HTTP: string;
        static PROXY_SOCKS4: string;
        static PROXY_SOCKS5: string;
        constructor();
    }
}
