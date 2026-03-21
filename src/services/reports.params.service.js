import { saledataModels } from "../models/index.js";
import path from "path";
import fs from "fs";
import { createObjectCsvWriter } from "csv-writer";
import moment from "moment";
import { timeStamp } from "console";


const mainP = async (req) => {
    const { startTime, endTime } = req.query;

    if (!startTime || !endTime) {
        throw new Error("startTime and endTime required");
    }

    const start = moment(startTime).toDate();
    const end = moment(endTime).toDate();

 
console.log("-------------console.log-----------")

    const data = await saledataModels.find({
        startTime: { $gte: start, $lte: end }
    }).lean();

    console.log("DATA LENGTH:", data.length);
    console.log("FIRST ITEM:", data[0]);

    const dir = path.join("src", "exports");
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    const fileName = `data-${Date.now()}.csv`;

    const csvWriter = createObjectCsvWriter({
        path: path.join(dir, fileName),
        header: [
            { id: "startTime", title: "STARTTIME" },
            { id: "endTime", title: "ENDTIME" },
            { id: "timeStamp", title: "TIMESTAMP" },
            {id: "type",title: "TYPE"},
            {id: "amountMismatched", title: "AMOUNTMISMATCHED"},
            {id: "initiatedCount",title: "INITIATEDCOUNT"},
            {id: "capturedCount",title: "CAPTUREDCOUNT"},
            {id: "deliveredCount",title: "DELIVEREDCOUNT"},
            {id: "deliveredAmount", title: "DELIVEREDAMOUNT"},
            {id: "failedCount", title: "FAILEDCOUNT"},
            {id: "failedAmount", title: "FAILEDAMOUNT"},
            {id: " refundCount",title: "REFUNDCOUNT"},
            {id: "refundAmount", title: "REFUNDAMOUNT"},
            {id: "preAuthRevokedCount",title: "PREAUTHREVOKEDAMOUNT"},
            {id:" preAuthRevokedAmount",title: "PREAUTHREVOKEDAMOUNT"},
            {id:" preAuthException",title: "PREAUTHEXCEPTION"},
            {id:" serviceStatusNotFound",title: "SERVICESTATUSNOTFOUND"},
            {id:" refundNotFound",title: "REFUNDNOTFOUND"}


        ]
    });


const formattedData = [];

data.forEach(record => {
    const base = {
        startTime: moment(record.startTime).toISOString(),
        endTime: moment(record.endTime).toISOString(),
        timeStamp: record.timeStamp,
    };

    const saleData = record.saleData || {};

    Object.keys(saleData).forEach(type => {
        const item = saleData[type];

        formattedData.push({
            ...base,
            type: type,
            amountMismatched: item.amountMismatched,
            initiatedCount: item.initiatedCount,
            capturedCount: item.capturedCount,
            deliveredCount: item.deliveredCount,
            deliveredAmount: item.deliveredAmount,
            failedCount: item.failedCount,
            failedAmount: item.failedAmount,
            refundCount: item.refundCount,
            refundAmount: item.refundAmount,
            preAuthRevokedCount: item.preAuthRevokedCount,
            preAuthRevokedAmount: item.preAuthRevokedAmount
        });
    });
});
    
// }));

    await csvWriter.writeRecords(formattedData);

    return { fileName };
};

export default {
    mainP
}
