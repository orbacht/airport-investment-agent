import { AirportData } from './airports.ts';
import { createApp } from './app.ts';
import { readConfig } from './config.ts';
import { createModel } from './model.ts';

const config = readConfig(process.env);
const server = createApp({
  model: createModel(config),
  data: await AirportData.open(config.SNAPSHOT_PATH),
  webRoot: config.WEB_ROOT,
  accessCode: config.ACCESS_CODE,
});
server.listen(config.PORT, () => console.log(JSON.stringify({ event: 'started', port: config.PORT })));

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
