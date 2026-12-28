import type { ConsoleShotData, ConsoleTourProject } from '../../lib/types';

/**
 * Real AWS Console screenshots, with numbered markers drawn on the settings that matter.
 * Used by /console-tour and by <ConsoleShot id="..." /> inside build guides.
 * Images live in public/console/<id>.webp. Account numbers and IDs in them are stand-ins:
 * never add a screenshot that shows a real account number, email address or key.
 */
export const consoleTour: ConsoleTourProject[] = [
  {
    id: 'dropvault',
    name: 'DropVault',
    to: '/projects/dropvault',
    intro: 'File sharing with expiring links. Its AWS resources are named `enclave-dev-...`, so that is what you filter by in the console.',
  },
  {
    id: 'quibble',
    name: 'Quibble',
    to: '/projects/quibble',
    intro: 'A real-time quiz. Look for the WebSocket API: it is what keeps every player connected during a game.',
  },
  {
    id: 'repoledger',
    name: 'RepoLedger',
    href: 'https://github.com/Yash19k/repoledger',
    intro: 'Keeps GitHub traffic stats permanently. A small design: two functions, one table and two schedules. There is no build guide for it here yet.',
  },
];

export const consoleShots: ConsoleShotData[] = [
  // ------------------------------------------------------------------ DropVault
  {
    id: 'dv-lambda-list', project: 'dropvault', serviceSlug: 'lambda', width: 2016, height: 1384,
    title: 'All the functions in one list',
    path: ['Lambda', 'Functions'],
    alt: 'Lambda function list filtered by enclave-dev, showing 13 Python 3.13 functions such as enclave-dev-share and enclave-dev-create-upload.',
    text: 'DropVault is a set of small functions, not one big server. Each one does a single job. The live app keeps growing, so it can have a few more than the build guide describes.',
    marks: [
      { label: 'Filter', text: 'Type part of a name to hide everything else in the account.' },
      { label: 'Function name', text: 'The name says the job: this one starts an upload. Click it to open its settings.' },
      { label: 'Runtime', text: 'The language and version that runs your code. Here, Python 3.13.' },
    ],
  },
  {
    id: 'dv-lambda-config', project: 'dropvault', serviceSlug: 'lambda', width: 1656, height: 1234,
    title: 'One function: memory and timeout',
    path: ['Lambda', 'Functions', 'enclave-dev-create-upload', 'Configuration'],
    alt: 'General configuration of the enclave-dev-create-upload function, showing 512 MB memory and a 30 second timeout.',
    text: 'The diagram at the top shows what calls this function (API Gateway). The settings are under the **Configuration** tab.',
    marks: [
      { label: 'Memory: 512 MB', text: 'More memory also gives the function more CPU, so it can finish faster.' },
      { label: 'Timeout: 30 seconds', text: 'Lambda stops the function if it runs longer than this, so a stuck request cannot run forever.' },
    ],
  },
  {
    id: 'dv-api-resources', project: 'dropvault', serviceSlug: 'api-gateway', width: 1656, height: 1234,
    title: 'The API as a tree of paths',
    path: ['API Gateway', 'APIs', 'enclave-dev-api', 'Resources'],
    alt: 'API Gateway resource tree for enclave-dev-api with paths such as /d/{code}, /login and /logout and their methods.',
    text: 'Read the tree like a folder structure: each branch adds a piece to the URL, and the coloured words are the HTTP methods it accepts.',
    marks: [
      { label: '/d/{code}', text: 'The short share link. `{code}` is a placeholder: it matches whatever code is in the URL.' },
      { label: '/login', text: '`POST` signs you in. `OPTIONS` answers the check a browser makes before calling an API on another domain (CORS).' },
      { label: 'Deploy API', text: 'If you edit a REST API by hand, nothing goes live until you deploy it. Terraform does this for you.' },
    ],
  },
  {
    id: 'dv-api-authorizer', project: 'dropvault', serviceSlug: 'api-gateway', width: 1656, height: 1084,
    title: 'The authorizer: who may call the API',
    path: ['API Gateway', 'APIs', 'enclave-dev-api', 'Authorizers'],
    alt: 'The enclave-dev-token authorizer: Lambda function, Authorization token source, a Bearer validation pattern and 300 seconds of caching.',
    text: 'An authorizer is the guard at the door. API Gateway asks it before it runs a protected function.',
    marks: [
      { label: 'Lambda function', text: 'The function that checks the token and answers allow or deny.' },
      { label: 'Token source', text: 'Where the token is read from: the `Authorization` header.' },
      { label: 'Token validation', text: 'A pattern the token must match. Anything else is rejected without running the function at all.' },
      { label: 'Authorization caching', text: 'The answer is remembered for 300 seconds, so the guard is not asked again on every request.' },
    ],
  },
  {
    id: 'dv-ddb-table', project: 'dropvault', serviceSlug: 'dynamodb', width: 2016, height: 1144,
    title: 'The files table',
    path: ['DynamoDB', 'Tables', 'enclave-files-dev', 'Settings'],
    alt: 'Settings of the enclave-files-dev DynamoDB table: partition key file_id, on-demand capacity and point-in-time recovery on.',
    text: 'This table remembers every file and share link. The files themselves are in S3.',
    marks: [
      { label: 'Partition key: file_id', text: 'The value DynamoDB uses to find an item. Every item needs one.' },
      { label: 'Capacity mode: On-demand', text: 'You pay per read and write, with no capacity to plan in advance.' },
      { label: 'Point-in-time recovery: On', text: 'The table can be restored to any second in the last 35 days, which helps after an accidental delete.' },
    ],
  },
  {
    id: 'dv-s3-block-public', project: 'dropvault', serviceSlug: 's3', width: 1656, height: 1024,
    title: 'A private bucket',
    path: ['S3', 'Buckets', 'enclave-dev-files-...', 'Permissions'],
    alt: 'Permissions tab of the DropVault files bucket, showing Block all public access set to On.',
    text: 'People upload private files here, so nobody can open the bucket directly. Downloads use short-lived presigned URLs instead.',
    marks: [
      { label: 'Permissions tab', text: 'Everything about who can reach the bucket is here.' },
      { label: 'Block all public access: On', text: 'Overrides any policy that would make files public by mistake. Leave it on unless you mean to publish the files.' },
    ],
  },
  {
    id: 'dv-s3-lifecycle', project: 'dropvault', serviceSlug: 's3', width: 1656, height: 1024,
    title: 'A rule that cleans up by itself',
    path: ['S3', 'Buckets', 'enclave-dev-files-...', 'Management'],
    alt: 'Management tab of the bucket with one enabled lifecycle rule named abort-incomplete-multipart-uploads.',
    text: 'Big files are uploaded in parts. If someone closes the tab halfway, the parts stay in the bucket, hidden but still billed.',
    marks: [
      { label: 'Lifecycle rule', text: 'Deletes the parts of an unfinished upload one day after it started.' },
      { label: 'Status: Enabled', text: 'A rule only runs while it is enabled. S3 runs it for you; there is no code.' },
    ],
  },
  {
    id: 'dv-amplify', project: 'dropvault', serviceSlug: 'amplify', width: 1656, height: 1234,
    title: 'The web app on Amplify Hosting',
    path: ['AWS Amplify', 'All apps', 'enclave-dev-web', 'Overview'],
    alt: 'Amplify overview for enclave-dev-web with a deployed dropvault branch and its web address.',
    text: 'Look under **Branches**: each one has a status (**Deployed**), the date of its last deployment and its own HTTPS address. **Visit deployed URL** opens the live site.',
    marks: [],
  },
  {
    id: 'dv-alarms', project: 'dropvault', serviceSlug: 'cloudwatch', width: 1896, height: 1234,
    title: 'Alarms that watch every function',
    path: ['CloudWatch', 'Alarms'],
    alt: 'CloudWatch alarm list filtered by enclave, with 14 alarms all in the OK state.',
    text: 'There are 14 alarms here: most watch one function for errors, and two watch the API for failed requests.',
    marks: [
      { label: 'State', text: '`OK` means the number is within its limit. `In alarm` means it crossed it, and SNS sends an email.' },
    ],
  },
  // ------------------------------------------------------------------ Quibble
  {
    id: 'qz-stack-resources', project: 'quibble', serviceSlug: 'cloudformation', width: 2016, height: 1024,
    title: 'Everything one deploy created',
    path: ['CloudFormation', 'Stacks', 'quibble', 'Resources'],
    alt: 'Resources tab of the quibble CloudFormation stack, listing 71 resources with logical ID, type and status.',
    text: 'One template made all 71 of these resources. Deleting the stack removes them together.',
    marks: [
      { label: 'Logical ID', text: 'The name used in `template.yaml`. Search the template for it to find the code behind a row.' },
      { label: 'Type', text: 'What it is: `AWS::DynamoDB::Table` is a table, `AWS::SNS::Topic` is an alerts topic.' },
      { label: 'Status', text: '`CREATE_COMPLETE` or `UPDATE_COMPLETE` is good. If a deploy fails, look here or in the **Events** tab first.' },
    ],
  },
  {
    id: 'qz-lambda-list', project: 'quibble', serviceSlug: 'lambda', width: 2016, height: 1234,
    title: 'Six functions run the whole game',
    path: ['Lambda', 'Functions'],
    alt: 'Lambda function list filtered by quibble, showing six Node.js 22 functions with descriptions.',
    text: 'The descriptions come from the template. Writing them makes a list like this readable months later.',
    marks: [
      { label: 'WsConnectFunction', text: 'Runs when a player connects: checks who they are and saves the connection.' },
      { label: 'WsMessageFunction', text: 'Runs for each game message: create, join, start, answer.' },
      { label: 'game-timer', text: 'Waits for a question to end, then moves the game on.' },
    ],
  },
  {
    id: 'qz-ws-routes', project: 'quibble', serviceSlug: 'api-gateway', width: 1656, height: 1024,
    title: 'WebSocket routes',
    path: ['API Gateway', 'APIs', 'quibble-ws', 'Routes'],
    alt: 'Routes of the quibble-ws WebSocket API: $connect, $default and $disconnect.',
    text: 'A WebSocket stays open, like a phone call. So its routes are about the call itself, not about URLs.',
    marks: [
      { label: '$connect', text: 'The call starts. This route can refuse it.' },
      { label: '$default', text: 'Any message that has no route of its own. Quibble sends every game action through here.' },
      { label: '$disconnect', text: 'The call ends, and the player is marked offline.' },
    ],
  },
  {
    id: 'qz-ddb-tables', project: 'quibble', serviceSlug: 'dynamodb', width: 1656, height: 1294,
    title: 'Nine tables, each with its own key',
    path: ['DynamoDB', 'Tables'],
    alt: 'DynamoDB table list showing the nine quibble tables with their partition and sort keys, next to tables of the other projects.',
    text: 'The rows starting with `quibble-` belong to this project. The others are DropVault (`enclave-`) and RepoLedger, in the same account.',
    marks: [
      { label: 'GamePlayTable', text: 'The busiest table: live game state and answers.' },
      { label: 'Partition key', text: 'Decides where an item is stored. `(S)` means the key is a string.' },
      { label: 'Sort key', text: 'Orders items that share a partition key. A dash means the table does not need one.' },
    ],
  },
  {
    id: 'qz-s3-website', project: 'quibble', serviceSlug: 's3', width: 1656, height: 1444,
    title: 'A bucket that is a website',
    path: ['S3', 'Buckets', 'quibble-frontendbucket-...', 'Properties', 'Static website hosting'],
    alt: 'Static website hosting section of the Quibble frontend bucket, enabled, with a bucket website endpoint.',
    text: 'This is the last section of the **Properties** tab, so scroll to the bottom. Unlike the DropVault bucket, this one is public on purpose: it only holds web pages.',
    marks: [
      { label: 'Hosting type', text: 'The bucket serves the files itself. The other option redirects visitors to another address.' },
      { label: 'Bucket website endpoint', text: 'The website address AWS gives you. It is `http` only: S3 website endpoints do not support HTTPS.' },
    ],
  },
  {
    id: 'qz-schedules', project: 'quibble', serviceSlug: 'eventbridge', width: 1896, height: 1024,
    title: 'Jobs that run on a timer',
    path: ['Amazon EventBridge', 'Scheduler', 'Scheduled rules (legacy)'],
    alt: 'EventBridge scheduled rules list with two quibble rules marked, both enabled.',
    text: 'AWS has moved scheduled rules to their own page and labels them "legacy". Click a rule to see how often it runs.',
    marks: [
      { label: 'GameTimerFunctionSweep', text: 'Every 2 minutes, closes games that everyone has left.' },
      { label: 'MonitorFunctionHealthCheck', text: 'Every minute, checks that the website, the API and the WebSocket still answer.' },
    ],
  },
  // ------------------------------------------------------------------ RepoLedger
  {
    id: 'rl-stack-resources', project: 'repoledger', serviceSlug: 'cloudformation', width: 2016, height: 1234,
    title: 'The whole app: 17 resources',
    path: ['CloudFormation', 'Stacks', 'repoledger', 'Resources'],
    alt: 'Resources tab of the repoledger CloudFormation stack with 17 resources, the DynamoDB table row marked.',
    text: 'Compare this with the 71 resources in Quibble. This is about as small as a complete app with a database gets.',
    marks: [
      { label: 'Logical ID', text: 'The name used in the template file.' },
      { label: 'Type', text: 'Read down this column to see the design: an API, functions, a role for each function, logs and a table.' },
      { label: 'Table', text: 'Set to `Retain` in the template: deleting the stack leaves this table, so the history is not lost.' },
    ],
  },
  {
    id: 'rl-lambda-list', project: 'repoledger', serviceSlug: 'lambda', width: 2016, height: 904,
    title: 'Two functions: one fast, one slow',
    path: ['Lambda', 'Functions'],
    alt: 'Lambda function list filtered by repoledger, showing repoledger-worker and repoledger-web.',
    text: 'Splitting quick work from slow work is a common serverless pattern.',
    marks: [
      { label: 'repoledger-web', text: 'Answers the browser. It must be quick, so it hands slow jobs to the worker.' },
      { label: 'repoledger-worker', text: 'Collects data from GitHub in the background, which can take minutes.' },
    ],
  },
  {
    id: 'rl-worker-config', project: 'repoledger', serviceSlug: 'lambda', width: 1656, height: 1234,
    title: 'The worker: 15 minutes to finish',
    path: ['Lambda', 'Functions', 'repoledger-worker', 'Configuration'],
    alt: 'General configuration of repoledger-worker, showing 512 MB memory, a 15 minute timeout and an EventBridge trigger.',
    text: 'The diagram shows **EventBridge (2)** as the trigger: two schedules start this function.',
    marks: [
      { label: 'Memory: 512 MB', text: 'Enough here, because the function mostly waits for GitHub to answer.' },
      { label: 'Timeout: 15 minutes', text: 'The longest Lambda allows. Compare it with the 30 seconds on the DropVault upload function.' },
    ],
  },
  {
    id: 'rl-worker-concurrency', project: 'repoledger', serviceSlug: 'lambda', width: 1656, height: 1294,
    title: 'A limit on how many run at once',
    path: ['Lambda', 'Functions', 'repoledger-worker', 'Configuration', 'Concurrency and recursion detection'],
    alt: 'Concurrency settings of repoledger-worker with reserved concurrency set to 10.',
    text: 'Lambda starts more copies of a function as work arrives. Sometimes you want a ceiling.',
    marks: [
      { label: 'Reserved concurrency: 10', text: 'At most 10 copies run at the same time. More jobs wait in a queue, which protects both the GitHub limit and the bill.' },
    ],
  },
  {
    id: 'rl-routes', project: 'repoledger', serviceSlug: 'api-gateway', width: 1656, height: 994,
    title: 'One route for everything',
    path: ['API Gateway', 'APIs', 'repoledger', 'Routes'],
    alt: 'Routes page of the repoledger HTTP API with a single $default route.',
    text: 'DropVault lists every path in API Gateway. RepoLedger does the opposite.',
    marks: [
      { label: '$default', text: 'Catches every request and sends it to one function, where Express (a Node.js web framework) picks the page.' },
    ],
  },
  {
    id: 'rl-ddb-backups', project: 'repoledger', serviceSlug: 'dynamodb', width: 1656, height: 1024,
    title: 'Backups you never have to run',
    path: ['DynamoDB', 'Tables', 'repoledger-Table-...', 'Backups'],
    alt: 'Backups tab of the repoledger table with point-in-time recovery on and a 35 day recovery period.',
    text: 'GitHub only keeps 14 days of traffic data, so this table can hold the only copy. That makes backups matter.',
    marks: [
      { label: 'Point-in-time recovery: On', text: 'DynamoDB backs up continuously. The two dates below show how far back you can restore. It costs extra.' },
    ],
  },
  {
    id: 'rl-schedules', project: 'repoledger', serviceSlug: 'eventbridge', width: 1896, height: 1564,
    title: 'The two schedules',
    path: ['Amazon EventBridge', 'Scheduler', 'Scheduled rules (legacy)'],
    alt: 'EventBridge scheduled rules list with the two repoledger rules marked, both enabled.',
    text: 'These replace a server that would sit idle between runs.',
    marks: [
      { label: 'WorkerFunctionCollectAll', text: 'Every 6 hours, collects fresh traffic numbers.' },
      { label: 'WorkerFunctionMaintenance', text: 'Every hour, does the housekeeping.' },
    ],
  },
  {
    id: 'rl-ssm', project: 'repoledger', width: 1656, height: 1024,
    title: 'Secrets, kept out of the code',
    path: ['Systems Manager', 'Parameter Store'],
    alt: 'Parameter Store list filtered by repoledger, showing two SecureString parameters. No values are shown.',
    text: 'Passwords and keys do not belong in code or on GitHub. The app reads them from Parameter Store when it runs. This list shows names only, never values.',
    marks: [
      { label: 'Name', text: 'Written like a path. The function has permission to read only what is under `/repoledger/`.' },
      { label: 'Type: SecureString', text: 'The value is stored encrypted. Use it for anything secret; `String` is for ordinary settings.' },
    ],
  },
];
