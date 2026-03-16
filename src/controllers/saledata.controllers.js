    import SaledataServices from "../services/saledata.service.js";
    import { ApiError } from "../utils/ApiError.js";
    import { asyncHandler } from "../utils/AsycHandler.js";

    const createNodes= asyncHandler(async(req,res)=>{
        console.log("ppppppppppppppppppppppppppppppppppppppppppppppppppp")
        const result = await SaledataServices.nodeModelsCreate(req.body)
        return res.status(result.statusCode).json(result)
    })

    const readNodes = asyncHandler(async(req,res)=>{
        const result = await SaledataServices.nodeModelsRead(req.params.id)
        return res.status(result.statusCode).json(result)
    })

    const updateNodes = asyncHandler(async(req,res)=>{
        const result = await SaledataServices.nodeModelsUpdate(req.params.id,req.body)
        return res.status(result.statusCode).json(result)
    })

    const deleteNodes = asyncHandler(async(req,res)=>{
        const result = await SaledataServices.nodeModelsDelete(req.params.id)
        return res.status(result.statusCode).json(result)
    })

    export default{
        createNodes,
        readNodes,
        updateNodes,
        deleteNodes,
    }