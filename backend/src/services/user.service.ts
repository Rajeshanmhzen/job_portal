import { prisma } from "../config/prisma";


export const getUserById = async(id:string) => {
    const user = await prisma.user.findUnique({
        where:{id},
        include:{
            experiences:true,
            email:true,
            fullname:true,
            skills:{include:{skill:true}},
        },
    });

    if(!user) throw new Error("User not found")
        return user;
};

export const updateUser = async(id:string, data:any) => {
    return prisma.user.update({where:{id}, data});
}

export const deleteUser = async(id:string)=> {
    return prisma.user.delete({where:{id}});
}