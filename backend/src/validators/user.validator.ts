import {z} from "zod"

export const updateUserSchema = z.object({
    fullname : z.string().optional(),
    location: z.string().optional(),
    email:z.string().optional(),
    experienceYears:z.number().optional(),
    proficPic:z.string().optional(),
});