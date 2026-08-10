import api from "./api";

export const getMessages = async (chatId) => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        `/messages/${chatId}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data.messages;

};