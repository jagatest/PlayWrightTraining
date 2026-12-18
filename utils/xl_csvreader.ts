import fs from 'fs';
import * as XLSX from 'xlsx';
import { parse } from 'csv-parse/sync';

export function getTestData() {

  const source = process.env.DATA_SOURCE || 'csv';

  let data: any[];

  if (source === 'excel') {

    const workbook = XLSX.readFile('features/test_data/Parameterization_PlayWright.xlsx');
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    data = XLSX.utils.sheet_to_json(sheet);

  } else {

    const content = fs.readFileSync('features/test_data/Parameterization_PlayWright.csv', 'utf-8');
    data = parse(content, {
      columns: true,
      skip_empty_lines: true,
      trim: true
    });
  }

  const mode = process.env.MODE || 'all';

  if (mode === 'single') {
    return data.filter(d => d.username === process.env.USERNAME);
  }

  if (mode === 'multiple') {
    const ids = (process.env.USERNAME || '').split(',');
    return data.filter(d => ids.includes(d.username));
  }

  return data;
}
