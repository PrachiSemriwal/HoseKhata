import { Response } from "express";

export function SuccessResponse(res: Response, data: any, message: string = "") {
    return res.json({ success: true, data: data, message: message })
}

export function FailureResponse(res: Response, err: any) {
    return res.json({ success: false, message: err.toString() })
}