import {supabase} from "../config.js"

export const getProfiles = async  (req,res)=>{
    
    try{
        const {data,error}= await supabase
        .from("profiles")
        .select("*")

        if(error){
            throw error
        }
       
        res.status(200).json(data)
   
    }catch(error){
        console.log("failed to fetch", error)
        res.status(500).json({message:" server failed"})
    }

}

export const getProfilebyId= async (req,res)=>{
    try{

    const {id}= req.params
   
    if(!id){
      return  res.status(400).json({message:"no id provided"})
    }
    const{data,error}=  await supabase
    .from("profiles")
    .select("*")
    .eq("id",id)
    .single()

    if(!data){
    throw error
    }
   
    console.log(data)
    return res.status(200).json(data)
}catch(error){
    console.error("faileto fetch ",error)
   return res.status(500).json({message:"failed to fetch user"})
}
}
