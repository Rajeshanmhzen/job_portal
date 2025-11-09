import {z} from "zod"

export const registerSchema = z.object ({
 fullname:z.string().min(3),
 email:z.email(),
 password:z.string().min(6),
 role:z.enum(["job_seeker", "recruiter"]),
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["job_seeker", "recruiter"]),
});