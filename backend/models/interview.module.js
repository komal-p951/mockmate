import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
    user: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    jobRole: {
        type: String,
        required: true
    },
    programmingLanguage: {
        type: String,
        default: "",
    },
    experienceLevel: {
      type: String,
      enum: ["Fresher", "Junior", "Mid", "Senior"],
      default: "Fresher",
    },
    totalQuestions: {
        type: Number,
        default: 5,
        min: 1,
        max: 50
    },
    questions: [
      {
        question: { type: String, required: true },
        answer: { type: String, default: "" },    // user ka bola hua (transcript)
        feedback: { type: String, default: "" },  // AI ka feedback
        score: { type: Number, min: 0, max: 10 },
      },
    ],
    status:{
        type:String,
        enum:["Ongoing","Completed","Cancelled"],
        default:"Ongoing"
    },
    summary: {
      overallScore: Number,
      strengths: [String],
      weaknesses: [String],
      tips: [String],
    },
    startedAt: {
        type: Date,
        default: Date.now
    },

    completedAt: {
        type: Date,
        default: null
    }
},{ timestamps: true })


const Interview = mongoose.model("Interview", interviewSchema);
export default Interview;