import mongoose from "mongoose"

const{Schema,model}= mongoose

const saleDataSchema = new mongoose.Schema({

    initiatedCount:{
        type:Number,
        required:true
    },

    capturedCount:{
        type:Number,
        required:true
    },

    capturedAmount:{
        type:Number,
        required:true
    },

    deliveredCount:{
        type:Number,
        required:true
    },

    deliveredAmount:{
        type:Number,
        required:true
    },

    deliveredTicketsCount:{
        type:Number,
        default:0
    },

    discountAmount:{
        type:Number,
        default:0
    },

    failedCount:{
        type:Number,
        default:0
    },

    failedAmount:{
        type:Number,
        default:0
    },

    refundCount:{
        type:Number,
        default:0
    },

    refundAmount:{
        type:Number,
        default:0
    },
     preAuthRevokedCount:{
        type:Number,
        default:0,
     },
     preAuthRevokedAmount:{
        type:Number,
        default:0,
     },
     preAuthException:{
        type:Array,
        default:0,
     },
     servicStatusNotFound:{
        type:Array,
        default:0,
     },
     refundNotFound:{
        type:Array,
        default:[],
     },
},{_id:false})


const reportSchema = new mongoose.Schema({

    startTime:{
        type:Date,
        required:true
    },

    endTime:{
        type:Date,
        required:true
    },

    timeStamp:{
        type:String,
        enum:["DAY","MONTH","YEAR"],
        required:true
    },

    amountMismatched:{
        type:Array,
        default:[]
    },

    saleData:{
        type:Map,
        of:saleDataSchema
    }
 
    
},{timestamps:true})


export default mongoose.model("Reports",reportSchema)




 