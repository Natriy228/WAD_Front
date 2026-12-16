import { resolve } from 'path';

import { generateApi } from 'swagger-typescript-api';

generateApi({
    name: 'wavesAPI.ts',
    output: resolve(process.cwd(), './src/wavesAPI'),
    url: 'http://localhost:5173/api-json',
    httpClientType: 'axios'
});