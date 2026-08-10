import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
    Prism as SyntaxHighlighter
} from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const MessageBubble = ({ message, isStreaming }) => {

    const [messageCopied, setMessageCopied] = useState(false);
    const [codeCopied, setCodeCopied] = useState(false);

    const isUser = message.sender === "user";

    const copyMessage = async () => {

        try {

            await navigator.clipboard.writeText(message.text);

            setMessageCopied(true);

            setTimeout(() => {
                setMessageCopied(false);
            }, 2000);

        } catch (error) {

            console.log("Copy error:", error);

        }

    };

    return (

        <div
            className={`
                flex
                w-full
                gap-2 sm:gap-3 md:gap-4
                items-start
                mb-6 sm:mb-8
                ${isUser ? "justify-end" : "justify-start"}
            `}
        >

            {/* AI Avatar */}
            {!isUser && (

                <div
                    className="
                        w-8 h-8
                        sm:w-10 sm:h-10
                        md:w-11 md:h-11
                        shrink-0
                        rounded-full
                        bg-gradient-to-br
                        from-cyan-400
                        to-blue-600
                        flex
                        items-center
                        justify-center
                        shadow-lg
                        shadow-cyan-500/20
                    "
                >
                    <i className="ri-robot-2-line text-lg sm:text-xl text-black"></i>
                </div>

            )}

            {/* Message */}
            <div
                className={`
                    min-w-0
                    w-fit
                    max-w-[92%]
                    sm:max-w-[85%]
                    md:max-w-[80%]
                    lg:max-w-4xl
                    rounded-2xl
                    sm:rounded-3xl
                    px-4
                    sm:px-5
                    md:px-6
                    py-4
                    sm:py-5
                    transition-all
                    duration-300

                    ${
                        isUser
                            ? `
                                bg-gradient-to-r
                                from-cyan-500
                                to-blue-600
                                text-white
                                shadow-xl
                                shadow-cyan-500/20
                            `
                            : `
                                bg-zinc-900
                                border
                                border-zinc-800
                                text-white
                                shadow-lg
                                shadow-black/20
                            `
                    }
                `}
            >

                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{

                        h1: ({ children }) => (
                            <h1 className="text-2xl sm:text-3xl font-bold mt-2 mb-4 break-words">
                                {children}
                            </h1>
                        ),

                        h2: ({ children }) => (
                            <h2 className="text-xl sm:text-2xl font-bold mt-5 mb-3 break-words">
                                {children}
                            </h2>
                        ),

                        h3: ({ children }) => (
                            <h3 className="text-lg sm:text-xl font-semibold mt-4 mb-2 break-words">
                                {children}
                            </h3>
                        ),

                        p: ({ children }) => (
                            <p className="leading-7 sm:leading-8 my-3 break-words">
                                {children}
                            </p>
                        ),

                        ul: ({ children }) => (
                            <ul className="list-disc pl-5 sm:pl-6 my-3 space-y-2">
                                {children}
                            </ul>
                        ),

                        ol: ({ children }) => (
                            <ol className="list-decimal pl-5 sm:pl-6 my-3 space-y-2">
                                {children}
                            </ol>
                        ),

                        li: ({ children }) => (
                            <li className="break-words">
                                {children}
                            </li>
                        ),

                        blockquote: ({ children }) => (
                            <blockquote
                                className="
                                    border-l-4
                                    border-cyan-400
                                    pl-3 sm:pl-4
                                    italic
                                    text-zinc-300
                                    my-5
                                "
                            >
                                {children}
                            </blockquote>
                        ),

                        table: ({ children }) => (
                            <div className="overflow-x-auto max-w-full my-5">
                                <table className="w-full min-w-[500px] border border-zinc-700">
                                    {children}
                                </table>
                            </div>
                        ),

                        th: ({ children }) => (
                            <th className="border border-zinc-700 bg-zinc-950 px-3 sm:px-4 py-2 text-left whitespace-nowrap">
                                {children}
                            </th>
                        ),

                        td: ({ children }) => (
                            <td className="border border-zinc-700 px-3 sm:px-4 py-2">
                                {children}
                            </td>
                        ),

                        code({ inline, className, children, ...props }) {

                            const match =
                                /language-(\w+)/.exec(className || "");

                            return !inline && match ? (

                                <div
                                    className="
                                        my-5
                                        max-w-full
                                        overflow-hidden
                                        rounded-xl
                                        border
                                        border-zinc-700
                                    "
                                >

                                    {/* Code Header */}
                                    <div
                                        className="
                                            flex
                                            items-center
                                            justify-between
                                            gap-3
                                            bg-[#1e1e1e]
                                            px-3
                                            sm:px-4
                                            py-3
                                        "
                                    >

                                        <div className="flex items-center gap-2 min-w-0">

                                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 shrink-0"></span>

                                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500 shrink-0"></span>

                                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 shrink-0"></span>

                                            <span className="ml-1 sm:ml-3 text-[10px] sm:text-xs uppercase tracking-wider text-zinc-400 truncate">
                                                {match[1]}
                                            </span>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {

                                                navigator.clipboard.writeText(
                                                    String(children).replace(/\n$/, "")
                                                );

                                                setCodeCopied(true);

                                                setTimeout(() => {
                                                    setCodeCopied(false);
                                                }, 2000);

                                            }}
                                            className="
                                                flex
                                                items-center
                                                gap-1.5
                                                shrink-0
                                                text-xs
                                                text-zinc-400
                                                hover:text-white
                                                transition
                                            "
                                        >

                                            <i
                                                className={
                                                    codeCopied
                                                        ? "ri-check-line"
                                                        : "ri-file-copy-line"
                                                }
                                            ></i>

                                            <span className="hidden sm:inline">
                                                {codeCopied ? "Copied" : "Copy"}
                                            </span>

                                        </button>

                                    </div>

                                    {/* Code */}
                                    <div className="overflow-x-auto">

                                        <SyntaxHighlighter
                                            style={oneDark}
                                            language={match[1]}
                                            PreTag="div"
                                            customStyle={{
                                                margin: 0,
                                                borderRadius: 0,
                                                background: "#111827",
                                                padding: "16px",
                                                fontSize: "13px",
                                                minWidth: "max-content"
                                            }}
                                            {...props}
                                        >
                                            {String(children).replace(/\n$/, "")}
                                        </SyntaxHighlighter>

                                    </div>

                                </div>

                            ) : (

                                <code
                                    className="
                                        bg-zinc-700
                                        px-1.5
                                        py-1
                                        rounded
                                        text-cyan-300
                                        break-words
                                    "
                                    {...props}
                                >
                                    {children}
                                </code>

                            );

                        }

                    }}
                >

                    {message.text}

                </ReactMarkdown>

                {/* Streaming Cursor */}
                {isStreaming && (

                    <span className="animate-pulse text-cyan-400 font-bold">
                        ▍
                    </span>

                )}

                {/* Copy */}
                {!isUser && (

                    <div className="flex justify-end mt-3">

                        <button
                            type="button"
                            onClick={copyMessage}
                            className="
                                flex
                                items-center
                                gap-1.5
                                text-xs
                                sm:text-sm
                                text-cyan-400
                                hover:text-cyan-300
                                transition
                            "
                        >

                            <i
                                className={
                                    messageCopied
                                        ? "ri-check-line"
                                        : "ri-file-copy-line"
                                }
                            ></i>

                            {messageCopied ? "Copied" : "Copy"}

                        </button>

                    </div>

                )}

            </div>

        </div>

    );

};

export default MessageBubble;