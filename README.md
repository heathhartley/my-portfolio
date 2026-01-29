# Portfolio Website on AWS

This repository contains the infrastructure and deployment code for my personal portfolio website hosted on AWS.

The site is a **static frontend** served from **Amazon S3**, distributed globally using **CloudFront**, secured with **HTTPS via ACM**, and routed using **Route 53**.

---

## 🏗 Architecture Overview

- **Amazon S3**
  - Stores the built frontend assets (`dist/`)
  - Bucket is private (no public access)

- **Amazon CloudFront**
  - Serves the site globally with low latency
  - Uses Origin Access Control (OAC) to securely access S3
  - Redirects HTTP → HTTPS

- **AWS Certificate Manager (ACM)**
  - Provides TLS certificate for `heathhartley.com`

- **Amazon Route 53**
  - Manages DNS for `heathhartley.com`
  - Alias A record points to the CloudFront distribution

---

## 📦 Frontend Deployment

The frontend is built and deployed automatically using AWS CDK:

- On every `cdk deploy`:
  1. Runs `npm install`
  2. Runs `npm run build`
  3. Uploads the `dist/` folder to S3

This is handled via `BucketDeployment` with Docker-based bundling to ensure consistent builds.

---

## 🧱 CDK Stacks

Stacks are designed to be **deployable independently**.

### `FrontendStack`
- Creates the S3 bucket
- Builds the frontend
- Uploads build artifacts to S3

### `WebHostingStack`
- Looks up the Route 53 hosted zone
- Creates or imports an ACM certificate
- Creates or imports a CloudFront distribution
- Creates a Route 53 alias record pointing to CloudFront


---

