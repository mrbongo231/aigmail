// Type declarations for @heyputer/puter.js
declare module '@heyputer/puter.js/src/init.cjs' {
    export function init(authToken: string): {
        ai: {
            chat: (
                messages: string | Array<{ role: string; content: string }>,
                options?: {
                    model?: string;
                    stream?: boolean;
                    temperature?: number;
                    max_tokens?: number;
                    tools?: Array<{
                        type: string;
                        function: {
                            name: string;
                            description: string;
                            parameters: object;
                        };
                    }>;
                }
            ) => Promise<{
                message: {
                    content: string;
                    tool_calls?: Array<{
                        id: string;
                        function: {
                            name: string;
                            arguments: string;
                        };
                    }>;
                };
            }>;
        };
        print: (content: string) => void;
    };
}
