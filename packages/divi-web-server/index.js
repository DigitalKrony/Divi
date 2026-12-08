/*!
 * Copyright (C) Design:Funedikly. All rights reserved.
 */

import { parseArgs } from 'node:util';
import { join, resolve } from 'node:path';

import express from 'express';
import { findWorkspacePackage } from '@df/utilities/_node.js';

const { values } = parseArgs({
  options: {
    workspace: { type: 'string', short: 'w' },
    port: { type: 'string', short: 'p' },
  },
});

const workspaceName = values.workspace ?? '@divi/web';
const workspace = findWorkspacePackage(workspaceName);
const __dirname = resolve(workspace.path);

const app = express();
const port = Number(values.port ?? process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new RangeError(
    `Invalid port "${values.port ?? process.env.PORT}". Expected an integer from 1 to 65535.`
  );
}

app.use(express.static(join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Frontend production server running on port ${port}`);
});
