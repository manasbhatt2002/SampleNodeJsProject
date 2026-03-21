import reportsParamsService from "../services/reports.params.service.js";
import path from "path";

const reports2 = async (req, res) => {
    try {
        const result = await reportsParamsService.mainP(req);

const filePath = path.resolve("src", "exports", result.fileName);
return res.download(filePath);

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export default{
    reports2
}



// import path from "path";

// const reports2 = async (req, res) => {
//     try {
//         const result = await reportsParamsService.mainP(req);

//         const filePath = path.resolve("src", "exports", result.fileName);

//         console.log("DOWNLOAD PATH:", filePath);

//         return res.download(filePath, result.fileName, (err) => {
//             if (err) {
//                 console.error("DOWNLOAD ERROR:", err);
//                 res.status(500).send("Download failed");
//             }
//         });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };