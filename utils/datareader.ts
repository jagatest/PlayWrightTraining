import fs from 'fs';
export function readDataFromFile(filePath: string): any {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const mode=process.env.MODE||'all';
    if(mode==='all'){
        return data;
    }
    if(mode==='single'){
        return data.filter((d:any)=>d.username===process.env.USERNAME);
    }
    if (mode==='multiple')
    {
        const username=process.env.USERNAME?.split(',')||[];
        return data.filter((d:any)=>username.includes(d.username));
        
    }
    return data;
}