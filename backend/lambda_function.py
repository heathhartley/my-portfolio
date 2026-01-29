# lambda_function.py
import os
import json
import boto3

sns = boto3.client('sns')

def lambda_handler(event, context):
    topic_arn = os.environ['TOPIC_ARN']
    message = event.get('body', 'Hello from Python!')

    sns.publish(TopicArn=topic_arn, Message=message)

    return {
        'statusCode': 200,
        'body': json.dumps({'message': 'Message sent to SNS!'})
    }
