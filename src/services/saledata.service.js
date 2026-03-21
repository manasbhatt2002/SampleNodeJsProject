import saleDatamodels from "../models/saledata.models.js";
import status from "http-status";
import { ApiError } from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js";


const nodeModelsCreate = async (data) => {
    // console.log("---------inside nodeModelCreate method------------")
    const node = await saleDatamodels.create(data);

    if (!node) {
        throw new ApiError(status.INTERNAL_SERVER_ERROR, "NO NEW BASIC MODEL IS CREATED");
    }
    return new ApiResponse(
        status.OK,
        node,
        "the node model gets created successfully"
    );
};

const nodeModelsRead = async (id) => {
    const node = await saleDatamodels.findById(id);

    if (!node) {
        throw new ApiError(status.INTERNAL_SERVER_ERROR, "NO NODE MODEL IS READ PROPERLY");
    }

    return new ApiResponse(
        status.OK,
        node,
        "THE MODEL IS READ CAREFULLY"
    );
};

const nodeModelsUpdate = async (id, data) => {
    const node = await saleDatamodels.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true }
    );

    if (!node) {
        throw new ApiError(
            status.INTERNAL_SERVER_ERROR,
            "THE MODEL IS NOT IN THE SITUATION TO BE UPDATED PROPERLY"
        );
    }

    return new ApiResponse(
        status.OK,
        node,
        "THE MODEL IS UPDATED PROPERLY"
    );
};

const nodeModelsDelete = async (id) => {
    const node = await saleDatamodels.findByIdAndDelete(id);

    if (!node) {
        throw new ApiError(
            status.INTERNAL_SERVER_ERROR,
            "THE NODE MODEL IS UNABLE TO GET DELETED"
        );
    }

    return new ApiResponse(
        status.OK,
        node,
        "THE MODEL IS DELETED PROPERLY"
    );
};

export default {
    nodeModelsCreate,
    nodeModelsRead,
    nodeModelsUpdate,
    nodeModelsDelete,
};