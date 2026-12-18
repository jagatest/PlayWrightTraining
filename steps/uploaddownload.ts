import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {UploadAndDownLoads} from '../pages/uploadanddownloads';

When('Upload the file {string}', async ({ page },filePath:string) => {
    const uploaddownload = new UploadAndDownLoads(page);
    await uploaddownload.uploadFile(filePath);
})
When('Download the file', async ({ page }) => {
    const download = new UploadAndDownLoads(page);
    await download.downLoadFile();
})

