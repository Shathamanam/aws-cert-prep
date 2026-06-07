"use client";

import { useState, useEffect, useRef } from "react";

const CERTIFICATIONS = [
  {
    id: "clf-c02",
    name: "AWS Cloud Practitioner",
    code: "CLF-C02",
    level: "Foundational",
    color: "#F59E0B",
    desc: "Entry-level certification covering core AWS services, pricing, and cloud concepts.",
    affiliate: {
      label: "Top-rated CLF-C02 prep course on Udemy",
      url: "https://www.udemy.com/course/aws-certified-cloud-practitioner-new/",
      price: "From $14.99",
      badge: "147,000+ students",
    },
    topics: ["Cloud Concepts", "Security & Compliance", "Technology", "Billing & Pricing"],
  },
  {
    id: "saa-c03",
    name: "AWS Solutions Architect",
    code: "SAA-C03",
    level: "Associate",
    color: "#10B981",
    desc: "Design resilient, high-performing, secure and cost-optimised architectures on AWS.",
    affiliate: {
      label: "Adrian Cantrill's SAA-C03 Course",
      url: "https://learn.cantrill.io/p/aws-certified-solutions-architect-associate",
      price: "From $40",
      badge: "Industry #1 rated",
    },
    topics: ["Compute", "Storage", "Databases", "Networking"],
  },
  {
    id: "dva-c02",
    name: "AWS Developer Associate",
    code: "DVA-C02",
    level: "Associate",
    color: "#6366F1",
    desc: "Develop, deploy and debug cloud-based applications using AWS.",
    affiliate: {
      label: "Stephane Maarek's DVA-C02 Course",
      url: "https://www.udemy.com/course/aws-certified-developer-associate-dva-c01/",
      price: "From $14.99",
      badge: "250,000+ students",
    },
    topics: ["Lambda", "DynamoDB", "API Gateway", "CI/CD"],
  },
  {
    id: "soa-c02",
    name: "AWS SysOps Administrator",
    code: "SOA-C02",
    level: "Associate",
    color: "#EC4899",
    desc: "Deploy, manage and operate scalable, highly available systems on AWS.",
    affiliate: {
      label: "Stephane Maarek's SOA-C02 Course",
      url: "https://www.udemy.com/course/ultimate-aws-certified-sysops-administrator-associate/",
      price: "From $14.99",
      badge: "95,000+ students",
    },
    topics: ["Monitoring", "High Availability", "Storage", "Networking"],
  },
];

const ALL_QUESTIONS = {
  "clf-c02": [
    { question: "Which AWS service provides a virtual server in the cloud?", options: ["AWS Lambda", "Amazon EC2", "Amazon S3", "Amazon RDS"], correctIndex: 1, explanation: "Amazon EC2 (Elastic Compute Cloud) provides resizable virtual servers (instances) in the cloud.", difficulty: "easy", topic: "Technology" },
    { question: "What is the AWS shared responsibility model?", options: ["AWS is responsible for everything", "Customers are responsible for everything", "AWS manages security of the cloud; customers manage security in the cloud", "Customers manage the physical infrastructure"], correctIndex: 2, explanation: "AWS is responsible for security OF the cloud (hardware, infrastructure), while customers are responsible for security IN the cloud (data, applications, IAM).", difficulty: "medium", topic: "Security & Compliance" },
    { question: "Which AWS service offers unlimited object storage?", options: ["Amazon EBS", "Amazon S3", "Amazon EC2 Instance Store", "Amazon EFS"], correctIndex: 1, explanation: "Amazon S3 is an object storage service offering virtually unlimited scalable storage in the cloud.", difficulty: "easy", topic: "Technology" },
    { question: "What does the AWS Free Tier offer?", options: ["Unlimited free usage of all services", "Free usage of certain services up to specified limits for 12 months", "Free usage only for students", "Free usage of EC2 only"], correctIndex: 1, explanation: "The AWS Free Tier offers limited free usage of many services for 12 months after account creation, plus some always-free services.", difficulty: "easy", topic: "Billing & Pricing" },
    { question: "Which cloud deployment model runs infrastructure entirely on-premises using AWS technology?", options: ["Public cloud", "Hybrid cloud", "Private cloud (AWS Outposts)", "Community cloud"], correctIndex: 2, explanation: "AWS Outposts brings AWS infrastructure and services on-premises, representing a private cloud deployment model.", difficulty: "medium", topic: "Cloud Concepts" },
    { question: "What is an AWS Region?", options: ["A single data center", "A collection of availability zones in a geographic area", "A content delivery network endpoint", "A virtual private network"], correctIndex: 1, explanation: "An AWS Region is a geographic area containing multiple, isolated Availability Zones connected by low-latency networking.", difficulty: "easy", topic: "Cloud Concepts" },
    { question: "Which AWS service should you use to manage user access and permissions?", options: ["Amazon Cognito", "AWS Shield", "AWS IAM", "AWS WAF"], correctIndex: 2, explanation: "AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely.", difficulty: "easy", topic: "Security & Compliance" },
    { question: "A company wants to reduce costs by only paying for compute time when their code runs. Which service best fits?", options: ["Amazon EC2", "Amazon ECS", "AWS Lambda", "Amazon Lightsail"], correctIndex: 2, explanation: "AWS Lambda is a serverless compute service where you pay only for the compute time your code actually consumes.", difficulty: "medium", topic: "Technology" },
    { question: "Which AWS pricing model offers the largest discount in exchange for a 1 or 3 year commitment?", options: ["On-Demand", "Spot Instances", "Reserved Instances", "Dedicated Hosts"], correctIndex: 2, explanation: "Reserved Instances offer up to 72% discount compared to On-Demand pricing in exchange for a 1 or 3 year commitment.", difficulty: "medium", topic: "Billing & Pricing" },
    { question: "What is the purpose of an AWS Availability Zone?", options: ["To provide global content delivery", "To isolate failures and provide high availability within a region", "To connect on-premises networks to AWS", "To host static websites"], correctIndex: 1, explanation: "Availability Zones are isolated locations within a region designed to be insulated from failures in other AZs, enabling high availability.", difficulty: "medium", topic: "Cloud Concepts" },
    { question: "Which service provides a managed relational database?", options: ["Amazon DynamoDB", "Amazon S3", "Amazon RDS", "Amazon ElastiCache"], correctIndex: 2, explanation: "Amazon RDS (Relational Database Service) provides managed relational databases including MySQL, PostgreSQL, Oracle and SQL Server.", difficulty: "easy", topic: "Technology" },
    { question: "What is the benefit of using AWS CloudFormation?", options: ["It provides DDoS protection", "It allows infrastructure to be provisioned as code", "It monitors application performance", "It manages DNS routing"], correctIndex: 1, explanation: "AWS CloudFormation lets you model and provision AWS resources using templates, enabling infrastructure as code.", difficulty: "medium", topic: "Technology" },
    { question: "Which support plan provides a dedicated Technical Account Manager (TAM)?", options: ["Basic", "Developer", "Business", "Enterprise"], correctIndex: 3, explanation: "The Enterprise Support plan includes a dedicated Technical Account Manager (TAM) who provides proactive guidance.", difficulty: "hard", topic: "Billing & Pricing" },
    { question: "What does 'elasticity' mean in cloud computing?", options: ["The ability to encrypt data", "The ability to automatically scale resources up or down based on demand", "The ability to move data between regions", "The ability to recover from disasters"], correctIndex: 1, explanation: "Elasticity refers to the ability to automatically acquire and release resources as needed to match current demand.", difficulty: "medium", topic: "Cloud Concepts" },
    { question: "Which AWS service provides a content delivery network (CDN)?", options: ["AWS Direct Connect", "Amazon Route 53", "Amazon CloudFront", "AWS Global Accelerator"], correctIndex: 2, explanation: "Amazon CloudFront is a CDN service that delivers content to users with low latency using a global network of edge locations.", difficulty: "medium", topic: "Technology" },
  ],
  "saa-c03": [
    { question: "A company needs to host a static website with high availability and minimal cost. What is the best solution?", options: ["Launch an EC2 instance with Apache", "Use Amazon S3 static website hosting with CloudFront", "Deploy an Elastic Beanstalk environment", "Use Amazon Lightsail"], correctIndex: 1, explanation: "S3 static website hosting combined with CloudFront provides a highly available, scalable, and cost-effective solution for static websites.", difficulty: "easy", topic: "Storage" },
    { question: "Which EC2 purchasing option is best for a workload that runs continuously for 1 year?", options: ["On-Demand", "Spot Instances", "Reserved Instances", "Scheduled Instances"], correctIndex: 2, explanation: "Reserved Instances provide significant savings (up to 72%) for predictable, steady-state workloads over 1 or 3 year terms.", difficulty: "easy", topic: "Compute" },
    { question: "A solutions architect needs to ensure that an RDS database is highly available. What should they implement?", options: ["Read Replicas", "Multi-AZ deployment", "Elastic Cache", "DynamoDB Streams"], correctIndex: 1, explanation: "RDS Multi-AZ deployment creates a synchronous standby replica in a different AZ, providing automatic failover for high availability.", difficulty: "medium", topic: "Databases" },
    { question: "Which service allows you to run containers without managing servers?", options: ["Amazon ECS on EC2", "AWS Fargate", "Amazon EC2 Auto Scaling", "AWS Elastic Beanstalk"], correctIndex: 1, explanation: "AWS Fargate is a serverless compute engine for containers that removes the need to provision and manage servers.", difficulty: "medium", topic: "Compute" },
    { question: "What is the purpose of an Amazon VPC?", options: ["To provide object storage", "To create an isolated virtual network in AWS", "To manage DNS routing", "To deliver content globally"], correctIndex: 1, explanation: "Amazon VPC lets you provision a logically isolated section of the AWS cloud where you can launch resources in a virtual network you define.", difficulty: "easy", topic: "Networking" },
    { question: "A company needs to transfer 50TB of data to AWS as quickly as possible. Which service should they use?", options: ["AWS Direct Connect", "AWS Snowball", "Amazon S3 Transfer Acceleration", "AWS DataSync"], correctIndex: 1, explanation: "AWS Snowball is a petabyte-scale data transport solution that uses physical devices, ideal for large data migrations where network transfer would be too slow.", difficulty: "medium", topic: "Storage" },
    { question: "Which S3 storage class is most cost-effective for data that is accessed less than once a month?", options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Glacier Instant Retrieval", "S3 Standard-IA"], correctIndex: 2, explanation: "S3 Glacier Instant Retrieval provides the lowest storage cost for long-lived data that is rarely accessed but requires millisecond retrieval.", difficulty: "medium", topic: "Storage" },
    { question: "What does an Application Load Balancer (ALB) operate at?", options: ["Layer 3 (Network)", "Layer 4 (Transport)", "Layer 7 (Application)", "Layer 2 (Data Link)"], correctIndex: 2, explanation: "ALB operates at Layer 7 (HTTP/HTTPS) and can route based on content, URL paths, host headers, and query strings.", difficulty: "medium", topic: "Networking" },
    { question: "A company wants to decouple their application components. Which service should they use?", options: ["Amazon RDS", "Amazon SQS", "Amazon CloudWatch", "AWS CloudTrail"], correctIndex: 1, explanation: "Amazon SQS (Simple Queue Service) is a fully managed message queuing service that decouples and scales microservices and distributed systems.", difficulty: "medium", topic: "Compute" },
    { question: "Which feature of Amazon S3 protects against accidental deletion of objects?", options: ["S3 Replication", "S3 Versioning", "S3 Lifecycle Policies", "S3 Transfer Acceleration"], correctIndex: 1, explanation: "S3 Versioning keeps multiple versions of an object, protecting against accidental deletion or overwrites.", difficulty: "easy", topic: "Storage" },
    { question: "A web application needs to authenticate millions of users. Which AWS service handles this?", options: ["AWS IAM", "Amazon Cognito", "AWS Directory Service", "AWS SSO"], correctIndex: 1, explanation: "Amazon Cognito provides user sign-up, sign-in, and access control for web and mobile apps, scaling to millions of users.", difficulty: "medium", topic: "Compute" },
    { question: "What is the maximum size of a single object in Amazon S3?", options: ["5 GB", "50 GB", "5 TB", "Unlimited"], correctIndex: 2, explanation: "The maximum size of a single object in Amazon S3 is 5 TB. Objects larger than 5 GB must use multipart upload.", difficulty: "hard", topic: "Storage" },
    { question: "Which AWS service provides a managed NoSQL database?", options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon Redshift"], correctIndex: 2, explanation: "Amazon DynamoDB is a fully managed NoSQL database service that provides fast and predictable performance with seamless scalability.", difficulty: "easy", topic: "Databases" },
    { question: "A company needs sub-millisecond latency for database reads. What should they add?", options: ["Read Replicas", "Multi-AZ", "Amazon ElastiCache", "Amazon Redshift"], correctIndex: 2, explanation: "Amazon ElastiCache is an in-memory caching service that provides sub-millisecond latency for read-heavy workloads.", difficulty: "hard", topic: "Databases" },
    { question: "Which routing policy in Route 53 distributes traffic based on the lowest latency for the end user?", options: ["Simple routing", "Weighted routing", "Latency-based routing", "Geolocation routing"], correctIndex: 2, explanation: "Latency-based routing directs users to the AWS region that provides the lowest latency, improving application performance.", difficulty: "hard", topic: "Networking" },
  ],
  "dva-c02": [
    { question: "Which AWS service allows you to run code in response to events without provisioning servers?", options: ["Amazon EC2", "AWS Lambda", "Amazon ECS", "AWS Batch"], correctIndex: 1, explanation: "AWS Lambda runs code in response to events and automatically manages compute resources, requiring no server provisioning.", difficulty: "easy", topic: "Lambda" },
    { question: "What is the maximum execution timeout for an AWS Lambda function?", options: ["5 minutes", "10 minutes", "15 minutes", "30 minutes"], correctIndex: 2, explanation: "The maximum execution timeout for a Lambda function is 15 minutes (900 seconds).", difficulty: "medium", topic: "Lambda" },
    { question: "Which DynamoDB feature allows you to capture changes to table data in real time?", options: ["DynamoDB Accelerator", "DynamoDB Streams", "DynamoDB Global Tables", "DynamoDB Transactions"], correctIndex: 1, explanation: "DynamoDB Streams captures a time-ordered sequence of item-level modifications in a DynamoDB table.", difficulty: "medium", topic: "DynamoDB" },
    { question: "What is the purpose of an API Gateway stage?", options: ["To authenticate API users", "To represent a snapshot of the API and enable deployment to environments like dev/prod", "To throttle API requests", "To cache API responses"], correctIndex: 1, explanation: "An API Gateway stage is a named reference to a deployment, allowing you to manage different environments (dev, staging, prod).", difficulty: "medium", topic: "API Gateway" },
    { question: "Which AWS service provides a fully managed CI/CD pipeline?", options: ["AWS CloudFormation", "AWS CodePipeline", "AWS CodeCommit", "AWS CodeBuild"], correctIndex: 1, explanation: "AWS CodePipeline is a fully managed CI/CD service that automates build, test, and deploy phases of your release process.", difficulty: "easy", topic: "CI/CD" },
    { question: "What does the 'X-Ray' service do in AWS?", options: ["Scans for security vulnerabilities", "Provides distributed tracing for applications", "Monitors EC2 instance health", "Encrypts data at rest"], correctIndex: 1, explanation: "AWS X-Ray helps developers analyze and debug production and distributed applications by providing end-to-end tracing.", difficulty: "medium", topic: "Lambda" },
    { question: "Which DynamoDB read consistency model provides the most up-to-date data?", options: ["Eventually consistent reads", "Strongly consistent reads", "Transactional reads", "Cached reads"], correctIndex: 1, explanation: "Strongly consistent reads return the most up-to-date data, reflecting all writes that received a successful response.", difficulty: "medium", topic: "DynamoDB" },
    { question: "What is the purpose of an SQS Dead Letter Queue (DLQ)?", options: ["To store encrypted messages", "To hold messages that could not be processed successfully", "To prioritise high-value messages", "To archive old messages"], correctIndex: 1, explanation: "A Dead Letter Queue receives messages that cannot be processed successfully after a maximum number of attempts, for troubleshooting.", difficulty: "medium", topic: "CI/CD" },
    { question: "Which Lambda invocation type is asynchronous?", options: ["RequestResponse", "DryRun", "Event", "Tail"], correctIndex: 2, explanation: "The 'Event' invocation type is asynchronous — Lambda queues the event and returns immediately without waiting for the function to complete.", difficulty: "hard", topic: "Lambda" },
    { question: "What is the primary key structure in DynamoDB?", options: ["Only a partition key", "A partition key and optional sort key", "Only a sort key", "A composite key of three attributes"], correctIndex: 1, explanation: "DynamoDB primary keys consist of a mandatory partition key and an optional sort key. Together they uniquely identify each item.", difficulty: "easy", topic: "DynamoDB" },
    { question: "Which API Gateway integration type passes the request directly to an AWS service without transformation?", options: ["HTTP", "AWS", "AWS_PROXY", "HTTP_PROXY"], correctIndex: 2, explanation: "AWS_PROXY (Lambda proxy integration) passes the entire request to Lambda as-is and returns the function's response directly.", difficulty: "hard", topic: "API Gateway" },
    { question: "What does CodeDeploy use to define deployment instructions?", options: ["buildspec.yml", "appspec.yml", "taskdef.json", "pipeline.json"], correctIndex: 1, explanation: "CodeDeploy uses an appspec.yml file to define the deployment steps, hooks, and file mappings for the application.", difficulty: "medium", topic: "CI/CD" },
    { question: "Which AWS service is used to store application secrets and database credentials securely?", options: ["AWS KMS", "AWS Secrets Manager", "AWS IAM", "Amazon S3 SSE"], correctIndex: 1, explanation: "AWS Secrets Manager helps protect secrets needed to access applications, services, and IT resources with automatic rotation.", difficulty: "medium", topic: "Lambda" },
    { question: "What is an API Gateway usage plan used for?", options: ["Deploying APIs to stages", "Setting throttling and quota limits for API keys", "Caching API responses", "Enabling CORS"], correctIndex: 1, explanation: "Usage plans let you set throttling and quota limits on individual API keys, allowing you to offer tiered API access to customers.", difficulty: "hard", topic: "API Gateway" },
    { question: "Which CodeBuild file defines the build commands and settings?", options: ["appspec.yml", "buildspec.yml", "template.yml", "dockerfile"], correctIndex: 1, explanation: "buildspec.yml is a YAML file used by CodeBuild that defines the build commands, environment variables, and phases.", difficulty: "easy", topic: "CI/CD" },
  ],
  "soa-c02": [
    { question: "Which AWS service monitors resource utilisation and application performance?", options: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS Trusted Advisor"], correctIndex: 1, explanation: "Amazon CloudWatch monitors AWS resources and applications, collecting metrics, logs, and setting alarms.", difficulty: "easy", topic: "Monitoring" },
    { question: "What does AWS CloudTrail record?", options: ["Application performance metrics", "API calls and user activity across AWS", "Network traffic flows", "Database query logs"], correctIndex: 1, explanation: "CloudTrail records API calls made in your AWS account, providing governance, compliance, and operational auditing.", difficulty: "easy", topic: "Monitoring" },
    { question: "An EC2 instance needs to recover automatically when a system status check fails. What should you configure?", options: ["Auto Scaling Group", "CloudWatch Alarm with EC2 recover action", "Elastic Load Balancer", "AWS Health Dashboard"], correctIndex: 1, explanation: "A CloudWatch alarm with the EC2 'recover' action automatically recovers an instance when a system status check fails.", difficulty: "medium", topic: "High Availability" },
    { question: "Which S3 feature automatically moves objects to cheaper storage tiers based on access patterns?", options: ["S3 Versioning", "S3 Replication", "S3 Intelligent-Tiering", "S3 Lifecycle Policies"], correctIndex: 2, explanation: "S3 Intelligent-Tiering automatically moves objects between access tiers based on changing access patterns, optimising costs.", difficulty: "medium", topic: "Storage" },
    { question: "What is the purpose of AWS Systems Manager Parameter Store?", options: ["To monitor system performance", "To store configuration data and secrets securely", "To patch EC2 instances", "To manage IAM policies"], correctIndex: 1, explanation: "Parameter Store provides secure, hierarchical storage for configuration data management and secrets management.", difficulty: "medium", topic: "Monitoring" },
    { question: "Which EBS volume type is best for high-performance databases requiring low latency?", options: ["gp2 (General Purpose SSD)", "io1/io2 (Provisioned IOPS SSD)", "st1 (Throughput Optimised HDD)", "sc1 (Cold HDD)"], correctIndex: 1, explanation: "io1/io2 Provisioned IOPS SSD volumes are designed for I/O-intensive workloads like databases requiring low latency and consistent IOPS.", difficulty: "medium", topic: "Storage" },
    { question: "What does an Auto Scaling Group's 'desired capacity' represent?", options: ["The maximum number of instances allowed", "The minimum number of instances required", "The number of instances the group tries to maintain", "The number of instances currently running"], correctIndex: 2, explanation: "Desired capacity is the number of instances that Auto Scaling attempts to maintain — it adjusts between min and max based on scaling policies.", difficulty: "easy", topic: "High Availability" },
    { question: "Which AWS service provides automated patch management for EC2 instances?", options: ["AWS Config", "AWS Systems Manager Patch Manager", "Amazon Inspector", "AWS Shield"], correctIndex: 1, explanation: "AWS Systems Manager Patch Manager automates patching of managed instances with operating system and application patches.", difficulty: "medium", topic: "Monitoring" },
    { question: "A company needs to ensure their application can handle a sudden spike in traffic. What should they implement?", options: ["Reserved Instances", "Auto Scaling with a dynamic scaling policy", "Dedicated Hosts", "Placement Groups"], correctIndex: 1, explanation: "Auto Scaling with dynamic scaling policies automatically adjusts capacity in response to changing demand, handling traffic spikes.", difficulty: "easy", topic: "High Availability" },
    { question: "Which CloudWatch feature allows you to search and analyse log data using queries?", options: ["CloudWatch Metrics", "CloudWatch Alarms", "CloudWatch Logs Insights", "CloudWatch Events"], correctIndex: 2, explanation: "CloudWatch Logs Insights enables interactive searching and analysis of log data using a purpose-built query language.", difficulty: "medium", topic: "Monitoring" },
    { question: "What is the difference between an EBS snapshot and an AMI?", options: ["They are identical", "A snapshot backs up an EBS volume; an AMI includes the snapshot plus launch configuration", "An AMI backs up a single volume; a snapshot includes the full instance", "Snapshots are for Linux; AMIs are for Windows"], correctIndex: 1, explanation: "An EBS snapshot is a backup of a volume, while an AMI includes the snapshot plus instance configuration data needed to launch new instances.", difficulty: "hard", topic: "Storage" },
    { question: "Which Route 53 health check action can automatically remove unhealthy endpoints from DNS responses?", options: ["Latency-based routing", "Failover routing with health checks", "Weighted routing", "Geolocation routing"], correctIndex: 1, explanation: "Route 53 failover routing combined with health checks automatically routes traffic away from unhealthy endpoints to healthy ones.", difficulty: "hard", topic: "High Availability" },
    { question: "What does AWS Config do?", options: ["Monitors application performance", "Records and evaluates AWS resource configurations over time", "Manages IAM permissions", "Automates deployments"], correctIndex: 1, explanation: "AWS Config continuously records AWS resource configurations and evaluates them against desired configurations for compliance.", difficulty: "medium", topic: "Monitoring" },
    { question: "Which EBS feature allows you to increase volume size without downtime?", options: ["EBS Snapshots", "EBS Elastic Volumes", "EBS Multi-Attach", "EBS Encryption"], correctIndex: 1, explanation: "EBS Elastic Volumes allows you to modify volume size, type, and IOPS on the fly without detaching or restarting the instance.", difficulty: "hard", topic: "Storage" },
    { question: "What is the purpose of an Elastic IP address?", options: ["To provide dynamic DNS", "To provide a static public IPv4 address that can be remapped to any instance", "To enable private networking", "To load balance traffic"], correctIndex: 1, explanation: "An Elastic IP is a static public IPv4 address that you can associate with any EC2 instance, allowing remapping during failures.", difficulty: "easy", topic: "Networking" },
  ],
};

const DIFFICULTY_LABELS = { easy: "Foundational", medium: "Associate", hard: "Professional" };

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function AffiliateCard({ cert, compact = false }) {
  const a = cert.affiliate;
  return (
    <a href={a.url} target="_blank" rel="noopener noreferrer"
      style={{ display: "block", background: "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(245,158,11,0.02) 100%)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 12, padding: compact ? "12px 16px" : "16px 20px", textDecoration: "none", transition: "border-color 0.2s", cursor: "pointer" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(245,158,11,0.5)"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(245,158,11,0.25)"}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{ fontSize: 20, marginTop: 1 }}>🎓</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#F59E0B", textTransform: "uppercase" }}>Recommended course</span>
            <span style={{ fontSize: 10, padding: "2px 7px", background: "rgba(245,158,11,0.15)", color: "#F59E0B", borderRadius: 20, fontWeight: 600 }}>{a.badge}</span>
          </div>
          <div style={{ fontSize: compact ? 13 : 14, fontWeight: 600, color: "#F1F0EC", marginBottom: 2 }}>{a.label}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>{a.price} · Affiliate link</span>
            <span style={{ fontSize: 12, color: "#F59E0B" }}>Enrol now →</span>
          </div>
        </div>
      </div>
    </a>
  );
}

function QuizQuestion({ question, index, total, onAnswer, answered, selected, timeLeft, totalTime }) {
  const progress = (timeLeft / totalTime) * 100;
  const timerColor = timeLeft > 15 ? "#10B981" : timeLeft > 7 ? "#F59E0B" : "#EF4444";

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#6B7280", letterSpacing: "0.05em" }}>Q{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <div style={{ width: 120, height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
            <div style={{ height: "100%", width: `${((index + 1) / total) * 100}%`, background: "#F59E0B", borderRadius: 2, transition: "width 0.4s ease" }} />
          </div>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: "50%", border: `2px solid ${timerColor}`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <svg style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }} viewBox="0 0 32 32" width="32" height="32">
            <circle cx="16" cy="16" r="14" fill="none" stroke={timerColor} strokeWidth="2" strokeOpacity="0.2" />
            <circle cx="16" cy="16" r="14" fill="none" stroke={timerColor} strokeWidth="2" strokeDasharray={`${2 * Math.PI * 14}`} strokeDashoffset={`${2 * Math.PI * 14 * (1 - progress / 100)}`} style={{ transition: "stroke-dashoffset 1s linear" }} />
          </svg>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, fontWeight: 700, color: timerColor, position: "relative", zIndex: 1 }}>{timeLeft}</span>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
          {question.difficulty && <span style={{ fontSize: 10, padding: "3px 9px", borderRadius: 20, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", flexShrink: 0, marginTop: 3, background: question.difficulty === "easy" ? "rgba(16,185,129,0.12)" : question.difficulty === "medium" ? "rgba(245,158,11,0.12)" : "rgba(239,68,68,0.12)", color: question.difficulty === "easy" ? "#10B981" : question.difficulty === "medium" ? "#F59E0B" : "#EF4444" }}>{DIFFICULTY_LABELS[question.difficulty]}</span>}
          {question.topic && <span style={{ fontSize: 10, padding: "3px 9px", borderRadius: 20, fontWeight: 600, background: "rgba(255,255,255,0.06)", color: "#9CA3AF", flexShrink: 0, marginTop: 3 }}>{question.topic}</span>}
        </div>
        <p style={{ fontSize: 17, lineHeight: 1.65, color: "#F1F0EC", margin: 0, fontFamily: "'Lora', Georgia, serif" }}>{question.question}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {question.options.map((opt, i) => {
          const letter = ["A", "B", "C", "D"][i];
          const isSelected = selected === i;
          const isCorrect = answered && i === question.correctIndex;
          const isWrong = answered && isSelected && i !== question.correctIndex;
          let bg = "rgba(255,255,255,0.03)", border = "rgba(255,255,255,0.08)", textColor = "#D1D5DB", letterBg = "rgba(255,255,255,0.06)", letterColor = "#6B7280";
          if (isCorrect) { bg = "rgba(16,185,129,0.1)"; border = "rgba(16,185,129,0.4)"; textColor = "#D1FAE5"; letterBg = "rgba(16,185,129,0.2)"; letterColor = "#10B981"; }
          if (isWrong) { bg = "rgba(239,68,68,0.08)"; border = "rgba(239,68,68,0.3)"; textColor = "#FEE2E2"; letterBg = "rgba(239,68,68,0.15)"; letterColor = "#EF4444"; }
          if (!answered && isSelected) { bg = "rgba(245,158,11,0.08)"; border = "rgba(245,158,11,0.4)"; textColor = "#FEF3C7"; letterBg = "rgba(245,158,11,0.15)"; letterColor = "#F59E0B"; }
          return (
            <button key={i} onClick={() => !answered && onAnswer(i)} disabled={answered}
              style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px", background: bg, border: `1px solid ${border}`, borderRadius: 10, cursor: answered ? "default" : "pointer", textAlign: "left", transition: "all 0.15s", width: "100%" }}
              onMouseEnter={e => { if (!answered) { e.currentTarget.style.background = "rgba(245,158,11,0.06)"; e.currentTarget.style.borderColor = "rgba(245,158,11,0.2)"; } }}
              onMouseLeave={e => { if (!answered) { e.currentTarget.style.background = bg; e.currentTarget.style.borderColor = border; } }}
            >
              <span style={{ width: 26, height: 26, borderRadius: 6, background: letterBg, color: letterColor, fontSize: 11, fontFamily: "'DM Mono', monospace", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>{letter}</span>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: textColor, flex: 1 }}>{opt}</span>
              {isCorrect && <span style={{ fontSize: 16, flexShrink: 0 }}>✓</span>}
              {isWrong && <span style={{ fontSize: 16, flexShrink: 0 }}>✗</span>}
            </button>
          );
        })}
      </div>

      {answered && question.explanation && (
        <div style={{ marginTop: 16, padding: "14px 16px", background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#818CF8", textTransform: "uppercase", marginBottom: 6 }}>Explanation</div>
          <p style={{ fontSize: 13, lineHeight: 1.65, color: "#C7D2FE", margin: 0 }}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
}

function ScoreScreen({ score, total, cert, questions, answers, onRestart, onNewCert }) {
  const pct = Math.round((score / total) * 100);
  const passed = pct >= 70;
  const wrongOnes = questions.filter((_, i) => answers[i] !== questions[i].correctIndex);

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontSize: 56, fontWeight: 800, fontFamily: "'Lora', Georgia, serif", color: passed ? "#10B981" : "#EF4444", lineHeight: 1, marginBottom: 8 }}>{pct}%</div>
        <div style={{ fontSize: 14, color: passed ? "#6EE7B7" : "#FCA5A5", marginBottom: 4 }}>{passed ? "🎉 Passing score! You're on track." : "Keep practising — you need 70% to pass."}</div>
        <div style={{ fontSize: 13, color: "#6B7280" }}>{score} correct out of {total} questions</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 28 }}>
        {[{ label: "Correct", val: score, color: "#10B981" }, { label: "Incorrect", val: total - score, color: "#EF4444" }, { label: "Pass mark", val: "70%", color: "#F59E0B" }].map(s => (
          <div key={s.label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "16px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: s.color, fontFamily: "'DM Mono', monospace" }}>{s.val}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 24 }}><AffiliateCard cert={cert} /></div>

      {wrongOnes.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#6B7280", textTransform: "uppercase", marginBottom: 12 }}>Review your mistakes</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {wrongOnes.slice(0, 3).map((q, i) => (
              <div key={i} style={{ padding: "12px 14px", background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.12)", borderRadius: 8 }}>
                <p style={{ fontSize: 13, color: "#D1D5DB", margin: "0 0 6px", lineHeight: 1.5 }}>{q.question}</p>
                <p style={{ fontSize: 12, color: "#10B981", margin: 0 }}>✓ {q.options[q.correctIndex]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onRestart} style={{ flex: 1, padding: "13px", background: "#F59E0B", border: "none", borderRadius: 10, color: "#0C1018", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Try again</button>
        <button onClick={onNewCert} style={{ flex: 1, padding: "13px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#F1F0EC", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Choose another cert</button>
      </div>
    </div>
  );
}

export default function AWSQuizApp() {
  const [screen, setScreen] = useState("home");
  const [selectedCert, setSelectedCert] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef(null);
  const TOTAL_TIME = 30;

  useEffect(() => {
    if (screen === "quiz" && !answered) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); handleAnswer(-1); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [screen, currentQ, answered]);

  function startQuiz(cert) {
    const pool = ALL_QUESTIONS[cert.id] || [];
    const selected = shuffle(pool).slice(0, 10);
    setSelectedCert(cert);
    setQuestions(selected);
    setAnswers([]);
    setCurrentQ(0);
    setScore(0);
    setSelectedOption(null);
    setAnswered(false);
    setTimeLeft(TOTAL_TIME);
    setScreen("quiz");
  }

  function handleAnswer(optionIndex) {
    clearInterval(timerRef.current);
    const isCorrect = optionIndex === questions[currentQ].correctIndex;
    setSelectedOption(optionIndex);
    setAnswered(true);
    if (isCorrect) setScore(s => s + 1);
    setAnswers(prev => [...prev, optionIndex]);
  }

  function nextQuestion() {
    if (currentQ + 1 >= questions.length) { setScreen("results"); }
    else { setCurrentQ(q => q + 1); setSelectedOption(null); setAnswered(false); setTimeLeft(TOTAL_TIME); }
  }

  const bgStyle = { minHeight: "100vh", background: "#0C1018", backgroundImage: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,158,11,0.06) 0%, transparent 60%)", fontFamily: "'DM Sans', system-ui, sans-serif", color: "#F1F0EC", padding: "0 16px 60px" };

  return (
    <div style={bgStyle}>
      <link href="https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500;700&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: screen === "home" ? 48 : 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, background: "#F59E0B", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#0C1018", fontFamily: "'DM Mono', monospace" }}>A</span>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" }}>AWSCertPrep</span>
          <span style={{ fontSize: 10, padding: "2px 7px", background: "rgba(245,158,11,0.12)", color: "#F59E0B", borderRadius: 20, fontWeight: 600, letterSpacing: "0.04em" }}>FREE</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {screen !== "home" && <button onClick={() => setScreen("home")} style={{ fontSize: 12, padding: "6px 12px", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 7, color: "#9CA3AF", cursor: "pointer" }}>← All certs</button>}
          <a href="https://aws.amazon.com/certification/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: "#6B7280", textDecoration: "none" }}>Official site ↗</a>
        </div>
      </div>

      {screen === "home" && (
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#F59E0B", textTransform: "uppercase", marginBottom: 12 }}>AI-powered practice exams</div>
            <h1 style={{ fontSize: 38, fontWeight: 700, fontFamily: "'Lora', Georgia, serif", lineHeight: 1.2, margin: "0 0 12px", letterSpacing: "-0.02em" }}>Pass your AWS certification<br /><span style={{ color: "#F59E0B" }}>on the first attempt.</span></h1>
            <p style={{ fontSize: 15, color: "#9CA3AF", lineHeight: 1.7, margin: "0 0 8px", maxWidth: 520 }}>Practice with exam-quality questions, timed to simulate real exam conditions. Each question includes a detailed explanation.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: 12, color: "#6B7280" }}>
              {["10 questions per session", "Timed 30s per question", "Detailed explanations", "Free forever"].map(f => (
                <span key={f} style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ color: "#10B981" }}>✓</span> {f}</span>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14, marginBottom: 40 }}>
            {CERTIFICATIONS.map(cert => (
              <div key={cert.id} style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px", transition: "border-color 0.2s", cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(245,158,11,0.25)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}
                onClick={() => startQuiz(cert)}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 20, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", background: `${cert.color}18`, color: cert.color }}>{cert.level}</span>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#4B5563", marginTop: 6 }}>{cert.code}</div>
                  </div>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: cert.color, marginTop: 4 }} />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, fontFamily: "'Lora', Georgia, serif", margin: "0 0 8px", lineHeight: 1.3 }}>{cert.name}</h3>
                <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.6, margin: "0 0 14px" }}>{cert.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
                  {cert.topics.map(t => <span key={t} style={{ fontSize: 10, padding: "3px 8px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 6, color: "#6B7280" }}>{t}</span>)}
                </div>
                <button style={{ width: "100%", padding: "10px", background: cert.color, border: "none", borderRadius: 8, color: "#0C1018", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Start practice exam →</button>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#4B5563", textTransform: "uppercase", marginBottom: 14 }}>Ready to book your exam?</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
              {CERTIFICATIONS.slice(0, 2).map(cert => <AffiliateCard key={cert.id} cert={cert} compact />)}
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 28 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 20 }}>
              {[
                { heading: "Cloud Practitioner", links: ["CLF-C02 practice test", "Free mock exam 2024", "Cloud concepts quiz"] },
                { heading: "Solutions Architect", links: ["SAA-C03 questions", "Architecture scenarios", "Mock exam free"] },
                { heading: "Developer Associate", links: ["DVA-C02 practice", "Lambda & serverless quiz", "CI/CD questions"] },
                { heading: "Resources", links: ["AWS official docs ↗", "Certification paths", "Exam tips"] },
              ].map(col => (
                <div key={col.heading}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#4B5563", textTransform: "uppercase", marginBottom: 10 }}>{col.heading}</div>
                  {col.links.map(l => <div key={l} style={{ fontSize: 12, color: "#374151", marginBottom: 6 }}>{l}</div>)}
                </div>
              ))}
            </div>
            <p style={{ fontSize: 11, color: "#374151", marginTop: 24 }}>AWSCertPrep contains affiliate links. We may earn a commission when you purchase a course through our links, at no extra cost to you. AWS is a trademark of Amazon Web Services.</p>
          </div>
        </div>
      )}

      {screen === "quiz" && questions[currentQ] && (
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <QuizQuestion question={questions[currentQ]} index={currentQ} total={questions.length} onAnswer={handleAnswer} answered={answered} selected={selectedOption} timeLeft={timeLeft} totalTime={TOTAL_TIME} />
          {answered && (
            <div style={{ maxWidth: 720, margin: "20px auto 0", display: "flex", flexDirection: "column", gap: 12 }}>
              {currentQ === 4 && <AffiliateCard cert={selectedCert} compact />}
              <button onClick={nextQuestion} style={{ width: "100%", padding: "14px", background: "#F59E0B", border: "none", borderRadius: 10, color: "#0C1018", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                {currentQ + 1 >= questions.length ? "See my results →" : "Next question →"}
              </button>
            </div>
          )}
        </div>
      )}

      {screen === "results" && (
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <ScoreScreen score={score} total={questions.length} cert={selectedCert} questions={questions} answers={answers} onRestart={() => startQuiz(selectedCert)} onNewCert={() => setScreen("home")} />
        </div>
      )}
    </div>
  );
}