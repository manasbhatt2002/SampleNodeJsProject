import axios from "axios";
import { saledataModels } from "../models/index.js"
import { response } from "express";

const main = async (req, res) => {
    try {

        const startTime = req.query.startTime;
        const endTime = req.query.endTime;

        const response = await axios({
            method: 'GET',
            url: `https://dmrc.autope.in/reports/v1/transaction/get-docs?from=${startTime}&to=${endTime}&timeStamp=DAY`
        });
        // database write 
        // write code to insert

        console.log("Reports fetched:", response.data);
        const data = response.data[0];
        const object = {
            startTime: data?.startTime,
            endTime:data?.endTime,
            timeStamp:data.timeStamp,
            amountMismatched: data?.amountMismatched,
            saleData: data?.saleData
        }
        const dbDATa = await saledataModels.create(object);

        return { statusCode: 200, message: "Data inserted successfully", data:dbDATa };
    } catch (error) {
        console.error('Error fetching reports data:', error);
    }
};

export default {
    main
}
 
