FROM public.ecr.aws/lambda/python:3.11

WORKDIR /var/task

# Copy dependency list first (for Docker caching)
COPY requirements.txt ./
RUN pip install --target "${LAMBDA_TASK_ROOT}" -r requirements.txt

# Copy your Lambda code
COPY lambda_function.py ./

# Set Lambda handler
CMD ["lambda_function.lambda_handler"]
