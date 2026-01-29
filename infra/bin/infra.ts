#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { BackendStack } from '../lib/backend-stack';
import { FrontendStack } from '../lib/frontend-stack';
import { WebHostingStack } from '../lib/web-hosting-stack';

const app = new cdk.App();
const sitePath = '../frontend'; 

const env = { account: process.env.CDK_DEFAULT_ACCOUNT, region: 'us-east-1' };

const backend = new BackendStack(app, 'BackendStack', { env });

const frontend = new FrontendStack(app, 'FrontendStack', {
  env,
  sitePath,
});

const domainName = 'heathhartley.com';
const cloudFrontDistributionId = process.env.CLOUDFRONT_ID;
const certificateArn = process.env.CERT_ARN;

new WebHostingStack(app, 'WebHostingStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: env.region },
  domainName,
  cloudFrontDistributionId,
  certificateArn,
});

// output: backend Lambda URL
new cdk.CfnOutput(app, 'LambdaFunctionUrl', {
  value: backend.functionUrl,
});
