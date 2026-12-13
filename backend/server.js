import { api } from './activity.js';
const port = Number(process.env.PORT || 8080);
api().listen(port, '0.0.0.0', () => console.log('Portfolio activity on port ' + port));
