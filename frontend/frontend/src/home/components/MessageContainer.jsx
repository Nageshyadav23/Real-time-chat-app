import React, { useEffect, useRef, useState } from 'react'
import userConversation from '../../zustans/userConver';
import { TbMessageChatbotFilled } from "react-icons/tb";
import { useAuth } from '../../context/Authcontext';
import { IoArrowBack, IoSend } from "react-icons/io5";
import axios from 'axios';
import { useSocketContext } from '../../context/socketContext';
import notify from "../../assets/Sound/play.mp3"

function MessageContainer() {

  const { messages, selectedConversation, setMessages, setSelectedConversation } = userConversation();
  const { authUser } = useAuth();
  const {socket} = useSocketContext();
  const [loading, setLoading] = useState(false);
  const [sending,setSending]=useState(false)
  const [sendData,setSendData]=useState("")
  const lastMessageRef = useRef();

useEffect(()=>{
    socket?.on("newMessage",(newMessage)=>{
      const sound = new Audio(notify);
      sound.play();
      setMessages([...messages,newMessage]);
    })

    return ()=> socket?.off("newMessage");

},[socket,setMessages,messages])


// for smooth scrolling
  useEffect(() => {
    const scrollToBottom = () => {
      if (lastMessageRef.current) {
        lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
      }
    };

    // Using requestAnimationFrame to ensure the scroll happens after DOM updates
    const timer = setTimeout(scrollToBottom, 100);

    return () => clearTimeout(timer); // Clean up the timer on component unmount
  }, [messages]);

  useEffect(() => {
    const getMsg = async () => {
      setLoading(true)
      try {
        const get = await axios.get(`/api/messages/${selectedConversation._id}`);
        const data = await get.data;
        if (data.success === false) {
          setLoading(false)
          console.log(data.message)
        }
        setLoading(false);
        setMessages(data)
      } catch (error) {
        setLoading(false)
        console.log(error)
      }
    }
    if (selectedConversation?._id) getMsg();
  }, [selectedConversation, setMessages])
  console.log(messages)

const handleSubmit=async(e)=>{
  e.preventDefault();
   setSending(true)
   try {
    const res =await axios.post(`/api/messages/send/${selectedConversation?._id}`,{message:sendData});
    const data = await res.data;
    if (data.success === false) {
      setSending(false)
      console.log(data.message)
    }
    setSending(false)
    setMessages([...messages,data])
   } catch (error) {
    setSending(false)
    console.log(error)
    
   }
}

const handleMessage=(e)=>{
  setSendData(e.target.value)
}


  return (
    <div className='msgcon'>
      {selectedConversation === null ? (
        <div className="beforemsg">
          <h1>Hello 😁!! <p>{authUser.username}😎</p> Buddy , why r u waiting ??</h1>
          <p>select a partner💞 to chat</p>
          <TbMessageChatbotFilled size={200} />
        </div>
      ) : (
        <>
          <div className="msghead">
            <img src={selectedConversation.profilepic} alt="" className='pp' />
            <h1>{selectedConversation.username}</h1>
          </div>
          <div className="msgbody">
            {loading && (
               <div className="flex w-full h-full flex-col items-center justify-center gap-4 bg-transparent">
              <div className="loading loading-spinner"></div></div>
            )}
            {!loading && messages.length === 0 && (
              <p className='nomsg'>Send a message to start Conversation</p>
            )}
            {!loading && messages.length > 0 && messages.map((messages,index) => (
              <div ref={lastMessageRef} key={messages._id}>
            <div  className={`chat ${messages.senderid === authUser._id? 'chat-end':'chat-start'}`}>
              {/* <div className='chat-image avatar'></div> */}
              <div className={`chat-bubble ${messages.senderid === authUser._id? 'box1':'box2'}`}>

                 {messages.message}
              </div>
              <div className="chat-footer text-{2px} opacity-80 text-black">
                {/* {new Date(messages.createdAt).toLocaleDateString('en-IN')} */}
                {new Date(messages.createdAt).toLocaleDateString('en-IN',{hour:"numeric",minute:"numeric"})}
              </div>
              </div>
              </div>

            ))}
          </div>
          <div className="send">
          <form  onSubmit={handleSubmit}>
              <input type="text" value={sendData} id="msg" required onChange={handleMessage} placeholder='message to talk' />
              <button type='submit'>
                {sending? <div className='loading loading-spinner'></div> : <IoSend size={25}/>}
              </button>
          </form>
          </div>
        </>
      )}
    </div>
  )
}

export default MessageContainer
