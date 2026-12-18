import dotenv from 'dotenv';
const env=process.env.ENV || 'qa';
const result=dotenv.config({path:'./environment/.env.'+env});
export const config={ 
    environment:env,
    baseURL:process.env.BASE_URL!,
    username:process.env.USERNAME!,
    password:process.env.PASSWORD!
}