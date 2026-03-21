import reportsClientsService from "../services/reports.clients.service.js";
import { asyncHandler } from "../utils/AsycHandler.js";

const reports = asyncHandler(async(req,res)=>{
    const result = await reportsClientsService.main(req, res)
    return res.status(result?.statusCode ?? 200).json(result)
})

export default{
    reports
}

