import axios from "axios";
import api from "./api";
const API = import.meta.env.VITE_API_URL;

export const createChat = async () => {

    const token = localStorage.getItem("token");

    const response = await axios.post(

        `${API}/chats`,

        {},

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data.chat;

};
export const getChats = async () => {

    const token = localStorage.getItem("token");

    const response = await axios.get(

        `${API}/chats`,

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    return response.data.chats;

};



export const updateChatTitle = async (chatId, title) => {

    const token = localStorage.getItem("token");

    const response = await api.put(

        "/chats/title",

        {
            chatId,
            title
        },

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data.chat;

};



///////////////////////////////   delete chat   ////////////////////////


export const deleteChat = async (chatId) => {

    const token = localStorage.getItem("token");

    const response = await api.delete(

        `/chats/${chatId}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};