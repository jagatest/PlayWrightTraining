# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\features.feature.spec.js >> Test the browser actions >> Login action
- Location: .features-gen\features\features.feature.spec.js:66:3

# Error details

```
Error: ENOENT: no such file or directory, open 'D:\PlayWrightTraining\testdata\testdata.json'
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import fs from 'fs';
  2  | export function readDataFromFile(filePath: string): any {
> 3  |     const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
     |                                ^ Error: ENOENT: no such file or directory, open 'D:\PlayWrightTraining\testdata\testdata.json'
  4  |     const mode=process.env.MODE||'all';
  5  |     if(mode==='all'){
  6  |         return data;
  7  |     }
  8  |     if(mode==='single'){
  9  |         return data.filter((d:any)=>d.username===process.env.USERNAME);
  10 |     }
  11 |     if (mode==='multiple')
  12 |     {
  13 |         const username=process.env.USERNAME?.split(',')||[];
  14 |         return data.filter((d:any)=>username.includes(d.username));
  15 |         
  16 |     }
  17 |     return data;
  18 | }
```