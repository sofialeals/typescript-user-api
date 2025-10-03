import type {ZodError} from "zod"

import type { User } from "../models/User.js"

export function zodErrorFormatter(error: ZodError): string[] {
    return error.issues.map(issue => issue.message)
}

export function removeUndefinedFormatter <T extends object>(newData: T): Partial<User> {
    return Object.fromEntries(
        Object.entries(newData).filter(([key, value]) => value !== undefined)
    ) as Partial<User>
}