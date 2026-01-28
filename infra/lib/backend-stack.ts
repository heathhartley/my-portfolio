import { Stack, StackProps, Duration } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as subscriptions from 'aws-cdk-lib/aws-sns-subscriptions';

export class BackendStack extends Stack {
  public readonly fn: lambda.Function;
  public readonly topic: sns.Topic;
  public readonly functionUrl: string;

  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // SNS Topic
    this.topic = new sns.Topic(this, 'NotificationTopic', {
      topicName: `portfolio-notifications-${this.account}-${this.region}`,
    });

    this.topic.addSubscription(
      new subscriptions.EmailSubscription('heathhartley22@gmail.com')
    );

    // Lambda (Python)
    this.fn = new lambda.Function(this, 'PublisherLambda', {
      runtime: lambda.Runtime.PYTHON_3_11,        
      handler: 'lambda_function.lambda_handler', 
      code: lambda.Code.fromAsset('../backend'),
      timeout: Duration.seconds(10),
      environment: {
        TOPIC_ARN: this.topic.topicArn,
      },
      reservedConcurrentExecutions: 2,
    });

    // Permissions: Lambda can publish to SNS
    this.topic.grantPublish(this.fn);

    // Lambda Function URL (public)
    const functionUrl = this.fn.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE,
    });
    this.functionUrl = functionUrl.url;
  }
}
