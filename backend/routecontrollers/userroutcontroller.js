import conversation from "../models/conversationModel.js";
import User from "../models/usermodels.js";

export const getuserbysearch=async(req,res)=>{
    try {
        const search=req.query.search ||"";
        const currentuserid=req.user._conditions._id;
        const user=await User.find({
          $and:[{
            $or:[
                {username:{$regex:'.*'+search+'.*',$options:'i'}},
                {fullname:{$regex:'.*'+search+'.*',$options:'i'}},
              

            ]
          },{
            _id:{$ne:currentuserid}
          }]
         
        }).select("-password").select("email")

        res.status(200).send(user)
        
        

    } catch (error) {
        res.status(500).send({
            success:false,
            message:"user not found"
        })
    }
}

export const getcurrentchatters=async(req,res)=>{
    try {
        const currentuserid=req.user._conditions._id;
        const currentchatters=await conversation.find({
            participants:currentuserid

        }).sort({
            updatedAt:-1
        });
        
        console.log(currentchatters);
        

        if(!currentchatters || currentchatters.length===0) return res.status(200).send([])

           const participantsids=currentchatters.reduce((ids,conver)=>{
            const otherparticipants=conver.participants.filter(id =>id !==currentuserid);
            
            return [...ids, ...otherparticipants]

           },[])
           console.log(participantsids);
           
           console.log(participantsids.filter(id => id.toString() !== currentuserid.toString()));
           
          const other=participantsids.filter(id => id.toString() !== currentuserid.toString());
           console.log('111');
           const user =await User.find({_id:{$in:other}}).select("-password").select("-email");
           console.log('1111');
           const users = other.map(id => user.find(u => u._id.toString() === id.toString()));
           res.status(200).send(users)

    } catch (error) {
        res.status(500).send({
            success:false,
            message:error
        })
    }
}