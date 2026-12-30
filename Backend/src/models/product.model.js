import mongoose, { Schema } from "mongoose";
import { productCategories } from "../constants/productCategories.js";
import { User } from "./user.model.js"

const productSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        price: {
            type : Number,
            required : true

        },
        category: {
            type: String,
            required: true,
            enum: productCategories
        },
        size: {
            type: String,
            required: true,
            trim: true,
            enum: ["small", "medium", "big"]
        },
        // minimumQuantity: {
        //     type: Number,
        //     required: true,
        //     min: 1
        // },
        productPhoto: {
            type: [String],
            required: true
        },
        orderBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        stock: {
            type: Number,
            required: true,
            min: 0
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    {
        timestamps: true
    }
)

export const Product = mongoose.model("Product", productSchema)