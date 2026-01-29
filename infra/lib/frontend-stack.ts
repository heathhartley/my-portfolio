import { Stack, StackProps, RemovalPolicy } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';
import * as path from 'path';
import * as cdk from 'aws-cdk-lib';

// Extend StackProps to include custom props
export interface FrontendStackProps extends StackProps {
  sitePath: string;
}

export class FrontendStack extends Stack {
  public readonly bucket: s3.Bucket;

  constructor(scope: Construct, id: string, props: FrontendStackProps) {
    super(scope, id, props);

    // Create Private Bucket
    this.bucket = new s3.Bucket(this, 'FrontendBucket', {
      bucketName: `heath-website-portfolio`,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // Deploy assets
    new s3deploy.BucketDeployment(this, 'DeployFrontend', {
      sources: [s3deploy.Source.asset(path.resolve(props.sitePath), {
        bundling: {
          image: cdk.DockerImage.fromRegistry('public.ecr.aws/sam/build-nodejs20.x'),
          command: [
            'bash', '-c',
            'npm install && npm run build && cp -r dist/* /asset-output/'
          ],
        },
      })],
      destinationBucket: this.bucket,
    });
  }
}
