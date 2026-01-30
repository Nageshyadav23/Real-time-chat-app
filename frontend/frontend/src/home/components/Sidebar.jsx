import React, { useEffect, useState } from 'react'
import { FcSearch } from "react-icons/fc"
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from '../../context/Authcontext';
import { useNavigate } from 'react-router-dom';
import { TbLogout2 } from "react-icons/tb";
import { GiExitDoor } from "react-icons/gi";
import userConversation from '../../zustans/userConver';
import { useSocketContext } from '../../context/socketContext';



function Sidebar() {
    const { authUser,setAuthUser } = useAuth();
    const {socket,onlineUser}=useSocketContext();
    const navigate = useNavigate();
    const [searchInput, setSearchInput] = useState('');
    const [searchUser, setSearchUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [chatUser, setChatUser] = useState([])
    const [newMsgUser,setNewMsgUser]=useState('');
    const [selectUserId, setSelectedUserId] = useState(null);
    const {messages,setMessages,selectedConversation,setSelectedConversation}=userConversation();

const nowOnline=chatUser.map((user)=>(user?._id))

//checking online
const isOnline = nowOnline.map(userid => onlineUser.includes(userid))


//green mark
useEffect(()=>{
    socket?.on("newMessage",(newMessage)=>{
     setNewMsgUser(newMessage)
    })
    return ()=> socket?.off("newMessage");

},[socket,messages])


    //show user u chatted
    useEffect(() => {
        const chatUserHandler = async () => {
            setLoading(true)
            try {
                const chatters = await axios.get('/api/users/currentchatters')
                const data = chatters.data;
                if (data.success === false) {
                    setLoading(false)
                    console.log(data.message)
                }
                setLoading(false)
                setChatUser(data)
            } catch (error) {
                setLoading(false)
                console.log(error)
            }
        }
        chatUserHandler()
    }, [])
    
// goback
    const goBack=()=>{
        setSearchUser([])
        setSearchInput('')
    }

// logout
    const logOut=async()=>{
        const confLogout=window.prompt("Type 'username' TO LOGOUT");
        if(confLogout.toLowerCase()==authUser.username.toLowerCase()){
            setLoading(true)
            try {
                const logout = await axios.post(`/api/auth/logout`);
                const data = logout.data;
                if (data.success === false) {
                    setLoading(false)
                    console.log(data.message)
                }
                toast.info(data.message)
               localStorage.removeItem('chatapp')
               setAuthUser(null)
               setLoading(false)
               setSelectedConversation(null)
               navigate('/login')
            } catch (error) {
                setLoading(false)
                console.log(error)
            }
        }
        else{
            toast.info("Logout cancelled")
        }
    }

// show user from the search results
    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const search = await axios.get(`/api/users/search?search=${searchInput}`);
            const data = search.data;
            if (data.success === false) {
                setLoading(false)
                console.log(data.message)
            }
            setLoading(false)
            
            if (data.length === 0) {
                toast.info("User not found")
            } else {
                setSearchUser(data)
            }
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

//show which user is selected
    const handleClick = (user) => {
        console.log(user)
        setSelectedConversation(user);
        setSelectedUserId(user._id)
        setNewMsgUser('');
    }

    
    return (
        <div className="sidebar">
            <div className="search">
                <form onSubmit={handleSearch}>
                    <input type="text" placeholder='search' value={searchInput} onChange={(e) => { setSearchInput(e.target.value) }} />
                    <button type="submit" disabled={loading}><FcSearch /></button>
                </form>
                <img src={authUser.profilepic} onClick={() => { navigate(`/profile/${authUser}?._id`) }} alt="" className='pp' />
            </div>
            <br />
            {searchUser?.length > 0 ? (
                <>
                 <div className="userlist">
                    {searchUser.map((user,index) => (
                        <div key={user._id}>
                        <div className={`avatar ${isOnline[index] ? 'online' : ''}`} onClick={() => { handleClick(user) }}>
                            <div className="pp">
                                <img src={user.profilepic} alt="" />
                            </div>
                            <div className="name">
                                <p>{user.username}</p>
                            </div>
                          
                        </div>
                    </div>
                    ))}
                 </div>
                 <div className="goback" onClick={goBack}>
                 <TbLogout2 size={25} />
                 </div>
                </>
            ) : (
                <>
                    <div className="userlist">
                        <div className="induser">
                            {chatUser?.length === 0 ? (
                                <div className="single">
                                    <h1> Hey !! Buddy , why are you alone </h1>
                                    <h2> Let's chat and make some new friends </h2>
                                </div>
                            ) : (<>
                                {chatUser.map((user, index) => (
                                    <div key={user._id}>
                                            <div className={`avatar ${isOnline[index] ? 'online' : ''}`}   onClick={() => { handleClick(user) }}>
                                                <div className="pp">
                                                    <img src={user.profilepic} alt="" />
                                                </div>
                                                <div className="name">
                                                    <p>{user.username}</p>
                                                </div>
                                                {newMsgUser.reciverid === authUser._id && newMsgUser.senderid === user._id ?
                                                <div className="count">+1
                                                </div>: <div className="nocount">

                                                </div>
}
                                            </div>
                                        </div>
                                         
                                    
                                ))}
                            </>)}
                        </div>
                    </div>
                    <div className="goback" onClick={logOut} >
                    <GiExitDoor size={25} /> 
                 </div>
                </>
            )}
        </div>
    )
}

export default Sidebar;
