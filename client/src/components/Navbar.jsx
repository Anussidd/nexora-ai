import React from "react";

const Navbar = ({ selectedChat }) => {
    return (
        <header
            className="
            sticky
            top-0
            z-40
            h-24
            bg-zinc-950/80
            backdrop-blur-xl
            border-b
            border-zinc-800
            px-8
            flex
            items-center
            justify-between
        "
        >
            {/* LEFT */}
            <div className="flex items-center gap-4">

                <div
                    className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-gradient-to-br
                    from-cyan-400
                    to-blue-600
                    flex
                    items-center
                    justify-center
                    shadow-xl
                    shadow-cyan-500/20
                "
                >
                    <i className="ri-robot-2-line text-3xl text-black"></i>
                </div>

                <div>

                    <h1 className="text-3xl font-black text-white tracking-tight">
                        Nexora AI
                    </h1>

                    <p className="text-zinc-400 text-sm">
                        FUTURE OF AI
                    </p>

                </div>

            </div>

            {/* CENTER */}
            <div className="hidden md:flex flex-col items-center">

                <span className="text-white font-semibold text-lg">
                    {selectedChat?.title || "New Conversation"}
                </span>

                <span className="text-zinc-500 text-sm">
                    AI Conversation
                </span>

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

                {/* Search */}
                <button
                    className="
                    w-12
                    h-12
                    rounded-xl
                    bg-zinc-900
                    border
                    border-zinc-700
                    hover:border-cyan-500
                    hover:bg-zinc-800
                    transition
                "
                >
                    <i className="ri-search-line text-xl text-white"></i>
                </button>

                {/* Theme */}
                <button
                    className="
                    w-12
                    h-12
                    rounded-xl
                    bg-zinc-900
                    border
                    border-zinc-700
                    hover:border-cyan-500
                    hover:bg-zinc-800
                    transition
                "
                >
                    <i className="ri-moon-fill text-yellow-400 text-xl"></i>
                </button>

                {/* Avatar */}
                <div
                    className="
                    w-12
                    h-12
                    rounded-full
                    bg-gradient-to-br
                    from-cyan-400
                    to-blue-600
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-lg
                    shadow-xl
                    shadow-cyan-500/30
                    cursor-pointer
                    hover:scale-105
                    transition
                "
                >
                    A
                </div>

            </div>
        </header>
    );
};

export default Navbar;