import React, { useState, useEffect, useRef } from "react";
import { FaRobot, FaPaperPlane, FaTimes, FaCommentDots } from "react-icons/fa";



const ChatWidget = () => {
    const [isOpen, setisOpen] = useState(false)
    const [messages, setmessages] = useState([])
    const [inputValue, setinputValue] = useState("")
    const [threadId, setthreadId] = useState(null)
    const messageEndRef = useRef(null)
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            const initialMessages = [
                { text: "Hello, I am your shopping Assistant!! How can I help you today?", isAgent: true }
            ];
            setmessages(initialMessages);

        }

    }, [isOpen, messages.length])
useEffect(() => {
  messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);


    const toggleChat = () => {
        setisOpen(!isOpen)
    }
    const handleInputChange = (e) => {
        setinputValue(e.target.value)
    }
    console.log(messages)
    const handleMessage = async (e) => {
        e.preventDefault()
        console.log(inputValue)
        const message = {
            text: inputValue,
            isAgent: false
        }
        setmessages(prevMessage => [...prevMessage, message])
        setinputValue("")
        const endpoint = threadId?`http://localhost:8000/chat/${threadId}`:`http://localhost:8000/chat`
        try{
            const response = await fetch (endpoint,{
                method:"POST",
                headers:{
                    'Content-Type':"application/json",
                },
                body:JSON.stringify({
                    message:inputValue
                })


            })
            if(!response.ok){
                throw new Error(`http status error:${response.status}`)
            }
            const data = await response.json()
            console.log("Success:",data)
            const agentResponse={
                text:data.response,
                isAgent:true,
                threadId:data.threadId
            }
            setmessages((prevMessage)=>[...prevMessage,agentResponse])
            setthreadId(data.threadId)

        }
        catch(error){
            console.log('Error:',error)
        }

    }
    


    return (
        <div className={`chat-widget-container ${isOpen ? "open" : ""}`}>
            {isOpen ? (
                <>
                    <div className="chat-header">
                        <div className="chat-title">
                            <FaRobot />
                            <h3>Shop assistant</h3>
                        </div>
                        <button className="close-button" onClick={toggleChat}>
                            <FaTimes />
                        </button>
                    </div>

                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index}>
                                <div
                                    className={`message ${msg.isAgent ? "message-bot" : "message-user"}`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messageEndRef} />
                    </div>

                    <form className="chat-input-container" onSubmit={handleMessage}>
                        <input
                            type="text"
                            className="message-input"
                            placeholder="Type your message.."
                            value={inputValue}
                            onChange={handleInputChange}
                        />
                        <button
                            type="submit"
                            className="send-button"
                            disabled={inputValue.trim() === ""}
                        >
                            <FaPaperPlane size={16} />
                        </button>
                    </form>
                </>
            ) : (
                <button className="chat-button" onClick={toggleChat}>
                    <FaCommentDots />
                </button>
            )}
        </div>
    );
};

export default ChatWidget;