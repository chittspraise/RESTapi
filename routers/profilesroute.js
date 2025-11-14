import express from "express"
import { getProfiles, getProfilebyId} from "../controllers/profiles.js"

const router = express.Router()

router.get("/", getProfiles)
router.get("/:id", getProfilebyId)


export default router