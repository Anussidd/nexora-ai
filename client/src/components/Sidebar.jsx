import "remixicon/fonts/remixicon.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";



const Sidebar = ({
    selectedChat,
    setSelectedChat,
    chats,
    sidebarOpen,
    setSidebarOpen,
    onNewChat,
    onDeleteChat,
    onRenameChat

}) => {

    const [editingChat, setEditingChat] = useState(null);

    const [newTitle, setNewTitle] = useState("");
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/login");

    };
    return (


        <aside
            className={`
        fixed
        xl:static
        inset-y-0
        left-0
        z-50

        w-[280px]
        sm:w-72

        h-screen
        shrink-0

        bg-zinc-950
        border-r
        border-zinc-800

        flex
        flex-col

        transition-transform
        duration-300
        ease-out

        ${sidebarOpen
                    ? "translate-x-0"
                    : "-translate-x-full lg:translate-x-0"
                }
    `}
        >
            <div className="xl:hidden absolute top-4 right-4 z-10">

                <button
                    onClick={() => setSidebarOpen(false)}
                    className="
            w-10
            h-10
            rounded-xl
            flex
            items-center
            justify-center
            text-zinc-400
            hover:text-white
            hover:bg-zinc-800
            transition
        "
                >
                    <i className="ri-close-line text-xl"></i>
                </button>

            </div>
            {/* Logo */}

            <div className=" px-5 sm:px-6 py-5 border-b border-zinc-800">

                <div className="flex items-center gap-4">

                    <div
                        className="
            w-11
            h-11
            rounded-xl
            shrink-0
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
                        <i className="ri-robot-2-line text-2xl text-black"></i>
                    </div>

                    <div>

                        <h1 className="text-xl font-bold text-white tracking-tight">
                            Nexora AI
                        </h1>

                        <p className="text-sm text-zinc-500 mt-1">
                            WORKSPACE
                        </p>

                    </div>

                </div>

            </div>

            {/* New Conversation */}

            <div className="p-5">
                <button
                    onClick={onNewChat}
                    className="
w-full
py-5
rounded-2xl

bg-gradient-to-r
from-cyan-500
to-blue-600

text-black
font-semibold

flex
items-center
justify-center
gap-3

hover:scale-[1.02]
hover:shadow-xl
hover:shadow-cyan-500/20

transition-all
duration-300
"
                >

                    <i className="ri-add-line text-xl"></i>

                    New Conversation

                </button>

            </div>

            {/* Chat History */}

            <div className="flex-1 overflow-y-auto px-4 pb-4">

                <p className="text-xs uppercase tracking-[3px] text-zinc-500 px-4 mb-3">
                    RECENT CHATS
                </p>

                <div className="space-y-2">

                    {

                        chats.map((chat) => (

                            <button
                                key={chat._id}
                                onClick={() => {

                                    setSelectedChat(chat);

                                    setSidebarOpen(false);

                                }}
                                className={`
                                    group
                                    w-full
                                    min-w-0
                                    flex
                                    items-center
                                    gap-3
                                    px-3
                                    sm:px-4
                                    py-3
                                    rounded-xl
                                    transition-all
                                    duration-200

                                    ${selectedChat?._id === chat._id
                                        ? "bg-cyan-500/10 border border-cyan-500 text-cyan-300"
                                        : "hover:bg-zinc-900 text-zinc-300"
                                    }
                                `}
                            >

                                <i className="ri-message-3-line text-cyan-400"></i>

                                {
                                    editingChat === chat._id ?

                                        <input

                                            autoFocus

                                            value={newTitle}

                                            onChange={(e) => setNewTitle(e.target.value)}

                                            onKeyDown={(e) => {

                                                if (e.key === "Enter") {

                                                    onRenameChat(chat._id, newTitle);

                                                    setEditingChat(null);

                                                }

                                            }}

                                            className="bg-transparent outline-none border-b border-cyan-400 flex-1"

                                        />

                                        :

                                        <span className="truncate flex-1">

                                            {chat.title}

                                        </span>

                                }
                                <div className="flex items-center gap-2">

                                    <i
                                        onClick={(e) => {

                                            e.stopPropagation();

                                            setEditingChat(chat._id);

                                            setNewTitle(chat.title);

                                        }}
                                        className="ri-edit-line opacity-0 group-hover:opacity-100 text-cyan-400 cursor-pointer transition"
                                    ></i>

                                    <i
                                        onClick={(e) => {

                                            e.stopPropagation();

                                            if (window.confirm("Delete this conversation?")) {

                                                onDeleteChat(chat._id);

                                            }

                                        }}
                                        className="ri-delete-bin-6-line opacity-0 group-hover:opacity-100 text-red-400 cursor-pointer transition"
                                    ></i>

                                </div>
                            </button>

                        ))

                    }

                </div>

            </div>

            {/* Bottom */}

            <div className="border-t border-zinc-800 p-4 sm:p-5  shrink-0">

                <div className="flex items-center gap-4">

                    <div
                        className="
            w-10
            h-10    
            sm:w-11
            sm:h-11
            shrink-0
            rounded-full
            bg-gradient-to-br
            from-cyan-400
            to-blue-600
            flex
            items-center
            justify-center
            text-black
            font-bold
            shadow-lg
            shadow-cyan-500/30
            "
                    >
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>

                        <h3 className="text-white font-semibold">
                            {user?.name}
                        </h3>

                        <p className="text-zinc-500 text-sm">

                            Free Plan

                        </p>

                    </div>

                </div>

                <button className="w-full mt-4 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition">

                    <i className="ri-settings-3-line text-cyan-400"></i>

                    <span className="text-zinc-300">

                        Settings

                    </span>

                </button>
                <button
                    onClick={handleLogout}
                    className="w-full mt-2 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 transition"
                >
                    <i className="ri-logout-box-r-line text-red-400"></i>

                    <span className="text-red-400">
                        Logout
                    </span>
                </button>

            </div>

        </aside>

    );

};

export default Sidebar;