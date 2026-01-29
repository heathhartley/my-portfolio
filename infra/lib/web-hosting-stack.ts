import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import { S3BucketOrigin } from 'aws-cdk-lib/aws-cloudfront-origins';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import { Stack, StackProps } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as dotenv from 'dotenv';

dotenv.config();

interface WebHostingStackProps extends StackProps {
  domainName: string;
  cloudFrontDistributionId?: string; 
  certificateArn?: string;           
}

export class WebHostingStack extends Stack {
  constructor(scope: Construct, id: string, props: WebHostingStackProps) {
    super(scope, id, props);

    const { domainName, cloudFrontDistributionId, certificateArn } = props;

    // Lookup Route 53 hosted zone
    const zone = route53.HostedZone.fromLookup(this, 'HostedZone', { domainName });

    let distribution: cloudfront.IDistribution;
    let cert: acm.ICertificate;

    if (cloudFrontDistributionId && certificateArn) {
      // Use existing CloudFront + ACM
      distribution = cloudfront.Distribution.fromDistributionAttributes(this, 'ExistingDistribution', {
        distributionId: cloudFrontDistributionId,
        domainName: `${cloudFrontDistributionId}.cloudfront.net`,
      });

      cert = acm.Certificate.fromCertificateArn(this, 'ExistingCert', certificateArn);
    } else {
      // Create new ACM cert (DNS validated)
      cert = new acm.Certificate(this, 'SiteCertificate', {
        domainName,
        validation: acm.CertificateValidation.fromDns(zone),
      });

     const bucket = s3.Bucket.fromBucketName(this, 'ImportedBucket', "heath-website-portfolio");

      // Create new CloudFront distribution
      const s3Origin = S3BucketOrigin.withOriginAccessControl(bucket);
      distribution = new cloudfront.Distribution(this, 'CloudFrontDistribution', {
        defaultRootObject: 'index.html',
        domainNames: [domainName],
        certificate: cert,
        defaultBehavior: {
          origin: s3Origin,
          viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        },
      });
    }

    // Route 53 alias record pointing to CloudFront
    new route53.ARecord(this, 'AliasRecord', {
      zone,
      recordName: domainName,
      target: route53.RecordTarget.fromAlias(new targets.CloudFrontTarget(distribution)),
    });
  }
}
