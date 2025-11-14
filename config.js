
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";


dotenv.config()

export const PORT = process.env.PORT|| 3000

const SUPABASE_URL= process.env.SUPABASE_URL
const SUPABASE_SERVICE_ROLE= process.env.SUPABASE_Service_Role

export const supabase = createClient(SUPABASE_URL,SUPABASE_SERVICE_ROLE)