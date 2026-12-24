'use strict';

const terraformModule = {
  id: 'terraform',
  title: 'Terraform',
  description: 'Terraform is the most widely-used Infrastructure as Code (IaC) tool. You describe cloud infrastructure in HCL (HashiCorp Configuration Language), and Terraform creates, updates, and destroys it for you. It works with AWS, Azure, Google Cloud, and over 1000 other providers.',
  objectives: [
    'Understand what Infrastructure as Code is and why it matters',
    'Read and write HCL syntax for providers, resources, variables, and outputs',
    'Use input variables and tfvars files to make configurations reusable',
    'Understand Terraform state and why it must be handled carefully',
    'Create and use Terraform modules to avoid duplication',
    'Provision real AWS infrastructure using the aws provider',
    'Run the full init/plan/apply/destroy workflow confidently',
    'Store state remotely and collaborate safely with a team',
  ],
  goals: [
    'Run terraform init, plan, apply, and destroy without errors',
    'Write a resource block that creates an AWS S3 bucket',
    'Define an input variable with a default value and reference it with var.name',
    'Write an output block that exposes a resource attribute',
    'Inspect state with terraform state list and terraform state show',
    'Create a reusable module and call it from a root configuration',
    'Configure an S3 remote backend with DynamoDB state locking',
    'Tag all resources consistently using locals',
  ],
  lessons: [
    {
      id: 'terraform-1',
      title: 'Lesson 1: What Is Terraform?',
      content: `Terraform is an Infrastructure as Code (IaC) tool created by HashiCorp. Instead of clicking through cloud consoles to create servers and databases, you write configuration files that describe the infrastructure you want. Terraform then creates it for you — and can update or destroy it when you change the files.

INFRASTRUCTURE AS CODE

Traditional infrastructure management ("ClickOps") has two big problems: it is not reproducible (you cannot recreate it exactly) and it is not auditable (no record of what changed and when). IaC solves both problems by treating infrastructure the same way developers treat source code.

Benefits of IaC:
  - Reproducible — run the same config in dev, staging, and production
  - Version-controlled — every change is tracked in Git
  - Auditable — pull request reviews catch mistakes before they reach production
  - Automated — no manual steps, no forgotten configurations
  - Self-documenting — the code IS the documentation

DECLARATIVE VS IMPERATIVE

Terraform is declarative. You describe the desired end state ("I want an S3 bucket named my-app") and Terraform figures out the steps to get there. This is different from imperative scripts (like Bash) where you write each step yourself.

TERRAFORM VS THE ALTERNATIVES

  Terraform        — multi-cloud, open source, HCL syntax, large ecosystem
  CloudFormation   — AWS-only, YAML/JSON, deeply integrated with AWS but verbose
  Pulumi           — multi-cloud, uses real programming languages (TypeScript, Python)
  Ansible          — primarily configuration management, not ideal for provisioning
  CDK              — AWS-only, generates CloudFormation, TypeScript/Python

Terraform is the industry standard for multi-cloud infrastructure.

THE CORE WORKFLOW

  1. Write HCL configuration files (.tf files)
  2. Run terraform init — downloads providers and modules
  3. Run terraform plan — previews what will be created/changed/destroyed
  4. Run terraform apply — executes the plan after you confirm
  5. Run terraform destroy — tears down all managed infrastructure

THE STATE FILE

Terraform keeps a terraform.tfstate file that maps your configuration to real resources. This is how Terraform knows what already exists vs what needs to be created. The state file is critical — treat it like a database, not a log file.

INSTALLATION

Download from terraform.io/downloads or use a package manager:
  Windows (winget):    winget install HashiCorp.Terraform
  Mac (Homebrew):      brew tap hashicorp/tap && brew install hashicorp/tap/terraform
  Linux:               follow instructions at developer.hashicorp.com/terraform/install

Verify: terraform -version`,
      quiz: [
        {
          question: 'What problem does Infrastructure as Code solve compared to managing infrastructure manually through cloud consoles?',
          options: [
            'It makes cloud services cheaper by negotiating bulk discounts',
            'It eliminates the need for cloud providers entirely',
            'It makes infrastructure reproducible, version-controlled, and auditable',
            'It automatically monitors infrastructure for security vulnerabilities',
          ],
          answer: 2,
        },
        {
          question: 'Terraform is described as "declarative." What does that mean?',
          options: [
            'You write each step of the provisioning process as a function call',
            'You describe the desired end state and Terraform determines the steps to reach it',
            'You declare variables before using them, like in a typed language',
            'You must declare every resource in alphabetical order',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of terraform plan?',
          options: [
            'It downloads providers and modules needed by the configuration',
            'It applies all changes immediately without asking for confirmation',
            'It previews what Terraform will create, change, or destroy before you commit',
            'It backs up the current state file before making changes',
          ],
          answer: 2,
        },
        {
          question: 'What is the terraform.tfstate file?',
          options: [
            'The main configuration file where you define your resources',
            'A log of every terraform apply command ever run',
            'A mapping between your configuration and the real resources Terraform manages',
            'A list of modules available in the Terraform Registry',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a brief description of the Terraform workflow. List the four main commands in order: init, plan, apply, destroy — and write a one-line comment above each explaining what it does.',
        starterCode: `# Terraform workflow — fill in a comment above each command
# explaining what it does

terraform init

terraform plan

terraform apply

terraform destroy`,
        solution: `# Downloads providers and modules listed in the configuration
terraform init

# Shows a preview of what will be created, changed, or destroyed
terraform plan

# Executes the plan — creates or updates real infrastructure
terraform apply

# Tears down all infrastructure managed by this configuration
terraform destroy`,
      },
    },
    {
      id: 'terraform-2',
      title: 'Lesson 2: HCL Syntax',
      content: `HCL (HashiCorp Configuration Language) is the language Terraform uses. It is designed to be human-readable and machine-writable. If you have used JSON or YAML, HCL will feel familiar but cleaner.

FILE STRUCTURE

A typical Terraform project has these files:
  main.tf       — resource definitions (the "what to build")
  providers.tf  — provider configuration (which clouds/services to use)
  variables.tf  — input variable declarations
  outputs.tf    — output value declarations
  terraform.tfvars — variable values (often gitignored for secrets)

You can put everything in one main.tf for small projects, but separating files makes larger projects easier to navigate.

PROVIDERS

A provider is a plugin that knows how to talk to a specific cloud or service. You configure it in a terraform block and a provider block:

  terraform {
    required_providers {
      aws = {
        source  = "hashicorp/aws"
        version = "~> 5.0"
      }
    }
  }

  provider "aws" {
    region = "us-east-1"
  }

RESOURCE BLOCKS

Resources are the main building blocks. Each resource has a type and a name:

  resource "aws_instance" "web" {
    ami           = "ami-0c55b159cbfafe1f0"
    instance_type = "t2.micro"
    tags = {
      Name = "my-web-server"
    }
  }

The resource type is "aws_instance" and the local name is "web". You reference this resource elsewhere as aws_instance.web.

VARIABLE BLOCKS

Variables make configurations reusable:

  variable "instance_type" {
    description = "EC2 instance type"
    type        = string
    default     = "t2.micro"
  }

Reference the variable with var.instance_type.

OUTPUT BLOCKS

Outputs expose values after apply, useful for scripts or other Terraform configurations:

  output "instance_public_ip" {
    description = "The public IP of the web server"
    value       = aws_instance.web.public_ip
  }

LOCALS

Locals define reusable expressions within a configuration:

  locals {
    common_tags = {
      Project     = "myapp"
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }

  resource "aws_instance" "web" {
    ami           = "ami-0c55b159cbfafe1f0"
    instance_type = var.instance_type
    tags          = local.common_tags
  }

DATA SOURCES

Data sources let you read existing infrastructure that Terraform does not manage:

  data "aws_ami" "ubuntu" {
    most_recent = true
    owners      = ["099720109477"]
    filter {
      name   = "name"
      values = ["ubuntu/images/hvm-ssd/ubuntu-*-22.04-amd64-server-*"]
    }
  }

  resource "aws_instance" "web" {
    ami           = data.aws_ami.ubuntu.id
    instance_type = "t2.micro"
  }

COMMENTS

  # single-line comment
  // also single-line
  /* multi-line
     comment */`,
      quiz: [
        {
          question: 'In the resource block "resource \\"aws_instance\\" \\"web\\" { ... }", what is "web"?',
          options: [
            'The AWS region where the instance will be created',
            'The local name used to reference this resource within the Terraform configuration',
            'The hostname that will be assigned to the EC2 instance',
            'The name of the AWS provider plugin',
          ],
          answer: 1,
        },
        {
          question: 'You defined a variable named "environment". How do you reference its value inside a resource block?',
          options: [
            '$environment',
            'variables.environment',
            'var.environment',
            'input.environment',
          ],
          answer: 2,
        },
        {
          question: 'What is the difference between a resource block and a data block in Terraform?',
          options: [
            'Resource blocks define infrastructure to create; data blocks read existing infrastructure that Terraform does not manage',
            'Data blocks create new infrastructure; resource blocks only read existing resources',
            'Resource blocks are for AWS; data blocks are for other cloud providers',
            'There is no difference — data is just an alias for resource',
          ],
          answer: 0,
        },
      ],
      exercise: {
        prompt: 'Write a Terraform resource block that creates an AWS S3 bucket. The resource type is "aws_s3_bucket" and the local name should be "app_bucket". Set the bucket argument to "my-app-bucket". Add a versioning block inside with enabled set to true. Also add a tags block with a Name tag set to "my-app-bucket".',
        starterCode: `# Write the S3 bucket resource block below
# Resource type: aws_s3_bucket
# Local name: app_bucket
# bucket = "my-app-bucket"
# versioning { enabled = true }
# tags { Name = "my-app-bucket" }
`,
        solution: `resource "aws_s3_bucket" "app_bucket" {
  bucket = "my-app-bucket"

  versioning {
    enabled = true
  }

  tags = {
    Name = "my-app-bucket"
  }
}`,
      },
    },
    {
      id: 'terraform-3',
      title: 'Lesson 3: Variables and Outputs',
      content: `Variables and outputs are how you make Terraform configurations flexible and reusable. Variables are inputs; outputs are results.

INPUT VARIABLES

Declare variables in variables.tf:

  variable "region" {
    description = "AWS region to deploy into"
    type        = string
    default     = "us-east-1"
  }

  variable "environment" {
    description = "Deployment environment: dev, staging, or production"
    type        = string
  }

  variable "instance_count" {
    description = "Number of EC2 instances to create"
    type        = number
    default     = 1
  }

  variable "enable_monitoring" {
    description = "Whether to enable detailed CloudWatch monitoring"
    type        = bool
    default     = false
  }

VARIABLE TYPES

  string  — text values: "us-east-1"
  number  — integer or float: 2, 3.14
  bool    — true or false
  list    — ordered collection: ["a", "b", "c"]
  map     — key-value pairs: { Name = "web", Env = "prod" }
  object  — structured type with named attributes
  any     — no type constraint (avoid when possible)

PROVIDING VARIABLE VALUES

Terraform looks for values in this order (later items override earlier):
  1. Default value in the variable declaration
  2. terraform.tfvars file (auto-loaded)
  3. *.auto.tfvars files (auto-loaded, alphabetically)
  4. -var="name=value" flag on the command line
  5. TF_VAR_name environment variable

TFVARS FILE EXAMPLE

  # terraform.tfvars
  region            = "us-west-2"
  environment       = "production"
  instance_count    = 3
  enable_monitoring = true

Do not commit terraform.tfvars to source control if it contains secrets. Add it to .gitignore and use a secrets manager instead.

ENVIRONMENT VARIABLES

  export TF_VAR_region="us-west-2"
  export TF_VAR_db_password="supersecret"

OUTPUT VALUES

Outputs expose values after apply. They appear in the terminal output and can be queried with terraform output:

  output "web_server_ip" {
    description = "Public IP address of the web server"
    value       = aws_instance.web.public_ip
  }

  output "bucket_arn" {
    description = "ARN of the S3 bucket"
    value       = aws_s3_bucket.app_bucket.arn
  }

  output "db_connection_string" {
    description = "Database connection string — do not log"
    value       = "postgres://${var.db_user}:${var.db_password}@${aws_db_instance.main.endpoint}/app"
    sensitive   = true
  }

Sensitive outputs are hidden in terminal output but still stored in state.

REFERENCING OUTPUTS FROM OTHER CONFIGURATIONS

When you use Terraform workspaces or multiple configurations:

  data "terraform_remote_state" "network" {
    backend = "s3"
    config = {
      bucket = "my-terraform-state"
      key    = "network/terraform.tfstate"
      region = "us-east-1"
    }
  }

  resource "aws_instance" "web" {
    subnet_id = data.terraform_remote_state.network.outputs.public_subnet_id
  }`,
      quiz: [
        {
          question: 'You need to pass a variable value without editing any .tf file. Which method works?',
          options: [
            'Setting an environment variable named TF_VAR_myvar',
            'Adding a comment to the resource block with the value',
            'Creating a file named default.tfvars',
            'Running terraform init -var-file=defaults',
          ],
          answer: 0,
        },
        {
          question: 'What does the "sensitive = true" setting on an output value do?',
          options: [
            'It encrypts the value in the state file',
            'It prevents the value from being created at all',
            'It hides the value in terminal output but still stores it in state',
            'It deletes the value after one terraform apply',
          ],
          answer: 2,
        },
        {
          question: 'In which order does Terraform look for variable values? (1 = lowest priority, 4 = highest)',
          options: [
            'TF_VAR env variable → tfvars file → default value → command-line -var flag',
            'Default value → tfvars file → TF_VAR env variable → command-line -var flag',
            'Command-line -var flag → TF_VAR env variable → tfvars file → default value',
            'Default value → command-line -var flag → TF_VAR env variable → tfvars file',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a variables.tf snippet that declares two variables: (1) "environment" of type string with no default, and (2) "instance_count" of type number with a default of 1. Then write an outputs.tf snippet with one output named "server_count" that exposes var.instance_count.',
        starterCode: `# variables.tf
# Declare "environment" (string, no default) and "instance_count" (number, default 1)


# outputs.tf
# Output "server_count" with value = var.instance_count
`,
        solution: `# variables.tf
variable "environment" {
  description = "Deployment environment"
  type        = string
}

variable "instance_count" {
  description = "Number of instances to create"
  type        = number
  default     = 1
}

# outputs.tf
output "server_count" {
  description = "Number of servers deployed"
  value       = var.instance_count
}`,
      },
    },
    {
      id: 'terraform-4',
      title: 'Lesson 4: Terraform State',
      content: `Terraform state is what makes Terraform know the difference between "this resource already exists" and "I need to create it." Without state, Terraform would try to recreate everything on every apply.

WHAT IS STATE?

The terraform.tfstate file is a JSON document that maps each resource in your configuration to its real-world counterpart. For example, it records that your aws_instance.web resource corresponds to EC2 instance i-0abc123def456789 in us-east-1.

STATE ENABLES:
  - Planning — Terraform compares current state to desired state to determine what to change
  - Performance — Terraform does not need to query the cloud for every resource on every plan
  - Dependency tracking — Terraform knows which resources depend on others
  - Destroy — Terraform knows exactly which resources to remove

WHY STATE IS CRITICAL

  - Never manually edit terraform.tfstate — corruption can make infrastructure unmanageable
  - Never delete terraform.tfstate — you will lose track of real resources (they still exist in the cloud)
  - Do not store terraform.tfstate in Git — it may contain secrets and causes merge conflicts
  - Use remote backends for team collaboration

REMOTE BACKENDS

For team environments, store state remotely instead of on disk:

S3 Backend with DynamoDB locking:

  terraform {
    backend "s3" {
      bucket         = "my-terraform-state-bucket"
      key            = "production/terraform.tfstate"
      region         = "us-east-1"
      dynamodb_table = "terraform-state-lock"
      encrypt        = true
    }
  }

Terraform Cloud backend (free for small teams):

  terraform {
    cloud {
      organization = "my-org"
      workspaces {
        name = "production"
      }
    }
  }

STATE COMMANDS

  terraform state list           — list all resources in state
  terraform state show ADDR      — show attributes of a specific resource
  terraform state mv SRC DEST    — rename a resource in state without destroying it
  terraform state rm ADDR        — remove a resource from state (resource still exists in the cloud)
  terraform state pull           — download and display remote state
  terraform state push           — upload local state to remote backend (dangerous!)
  terraform refresh              — update state to match real infrastructure
  terraform import ADDR ID       — import existing infrastructure into state

STATE DRIFT

Drift happens when real infrastructure changes outside of Terraform (someone manually modified a resource in the console). Terraform detects drift during plan and shows it as a diff. The fix is usually to either update your configuration to match reality, or run apply to bring reality back into line with your configuration.

WORKSPACES

Workspaces let you use the same configuration with separate state files for different environments:

  terraform workspace new staging
  terraform workspace select production
  terraform workspace list

Workspaces are good for small teams. For larger teams, separate directories with separate state files are easier to reason about.`,
      quiz: [
        {
          question: 'You manually deleted a resource in the AWS console that Terraform created. What happens on the next terraform plan?',
          options: [
            'Terraform ignores the missing resource and continues normally',
            'Terraform detects drift and shows that it will recreate the missing resource',
            'Terraform permanently removes the resource from configuration',
            'Terraform fails with an error and cannot continue until the resource is restored',
          ],
          answer: 1,
        },
        {
          question: 'Which command removes a resource from Terraform state without destroying the actual cloud resource?',
          options: [
            'terraform destroy -target=ADDR',
            'terraform state delete ADDR',
            'terraform state rm ADDR',
            'terraform apply -remove=ADDR',
          ],
          answer: 2,
        },
        {
          question: 'Why should you NOT store terraform.tfstate in a Git repository?',
          options: [
            'Git cannot handle JSON files larger than 1 MB',
            'State files may contain secrets and cause merge conflicts in team environments',
            'Terraform will refuse to run if it detects a .git directory',
            'State files are binary and cannot be diff\'d in GitHub pull requests',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Terraform backend configuration block that stores state in S3. The bucket should be "my-company-tfstate", the key should be "apps/api/terraform.tfstate", the region should be "us-east-1", the dynamodb_table should be "terraform-locks", and encrypt should be true.',
        starterCode: `terraform {
  # Add a backend "s3" block here
  # bucket         = "my-company-tfstate"
  # key            = "apps/api/terraform.tfstate"
  # region         = "us-east-1"
  # dynamodb_table = "terraform-locks"
  # encrypt        = true
}`,
        solution: `terraform {
  backend "s3" {
    bucket         = "my-company-tfstate"
    key            = "apps/api/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}`,
      },
    },
    {
      id: 'terraform-5',
      title: 'Lesson 5: Modules',
      content: `Modules are reusable packages of Terraform configuration. Instead of copy-pasting the same VPC setup across ten projects, you write it once as a module and call it everywhere.

WHAT IS A MODULE?

Every Terraform configuration is technically a module — the root module. A child module is any directory of .tf files that you call from somewhere else.

CREATING A MODULE

  modules/
    vpc/
      main.tf       — resource definitions
      variables.tf  — input variables
      outputs.tf    — output values

modules/vpc/variables.tf:

  variable "cidr_block" {
    description = "CIDR block for the VPC"
    type        = string
  }

  variable "name" {
    description = "Name tag for the VPC"
    type        = string
  }

modules/vpc/main.tf:

  resource "aws_vpc" "this" {
    cidr_block = var.cidr_block
    tags = {
      Name = var.name
    }
  }

modules/vpc/outputs.tf:

  output "vpc_id" {
    value = aws_vpc.this.id
  }

CALLING A MODULE

In your root configuration (main.tf):

  module "vpc" {
    source     = "./modules/vpc"
    cidr_block = "10.0.0.0/16"
    name       = "production-vpc"
  }

  resource "aws_subnet" "public" {
    vpc_id     = module.vpc.vpc_id
    cidr_block = "10.0.1.0/24"
  }

MODULE SOURCES

  Local path:          source = "./modules/vpc"
  Git repository:      source = "github.com/my-org/terraform-modules//vpc"
  Terraform Registry:  source = "terraform-aws-modules/vpc/aws"
  Specific version:    version = "5.1.2"

TERRAFORM REGISTRY

The Terraform Registry (registry.terraform.io) hosts thousands of community and official modules. Official modules are verified by HashiCorp. Example — using the official AWS VPC module:

  module "vpc" {
    source  = "terraform-aws-modules/vpc/aws"
    version = "5.1.2"

    name = "my-vpc"
    cidr = "10.0.0.0/16"

    azs             = ["us-east-1a", "us-east-1b"]
    private_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
    public_subnets  = ["10.0.101.0/24", "10.0.102.0/24"]

    enable_nat_gateway = true
    single_nat_gateway = true
  }

MODULE VERSIONING

Always pin module versions in production:

  module "vpc" {
    source  = "terraform-aws-modules/vpc/aws"
    version = "~> 5.1"  # allows 5.1.x but not 5.2.0
  }

  module "eks" {
    source  = "terraform-aws-modules/eks/aws"
    version = "= 20.2.1"  # exact version
  }

WHEN TO USE MODULES

Use modules when:
  - The same infrastructure pattern appears in multiple places
  - You want to enforce standards across teams
  - A set of resources logically belong together (VPC + subnets + route tables)

Do not over-modularize small projects — a single main.tf is easier to read than a deeply nested module hierarchy.`,
      quiz: [
        {
          question: 'You have written a module in ./modules/database. How do you call it from your root main.tf?',
          options: [
            'import "./modules/database" as database { ... }',
            'module "database" { source = "./modules/database" }',
            'include "database" from "./modules/database"',
            'terraform module add ./modules/database',
          ],
          answer: 1,
        },
        {
          question: 'Why should you pin module versions in production configurations?',
          options: [
            'Terraform requires a version constraint to download registry modules',
            'Without pinning, terraform apply will always use the oldest available version',
            'Unpinned modules can automatically upgrade to breaking changes, causing unexpected infrastructure changes',
            'Pinning modules makes terraform plan run faster',
          ],
          answer: 2,
        },
        {
          question: 'A module exposes an output named "vpc_id". You called the module with the name "network". How do you reference the output?',
          options: [
            'network.vpc_id',
            'module.network.outputs.vpc_id',
            'module.network.vpc_id',
            'output.network.vpc_id',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a module call in main.tf that invokes a local module at "./modules/vpc". Name the module call "main_vpc". Pass two input variables: cidr_block set to "10.0.0.0/16" and name set to "production". Then write one line that references the module\'s vpc_id output to set the vpc_id argument of an aws_subnet resource.',
        starterCode: `# Call the ./modules/vpc module with the name "main_vpc"
# Pass: cidr_block = "10.0.0.0/16" and name = "production"


# Reference the module output: module.main_vpc.vpc_id
resource "aws_subnet" "public" {
  # set vpc_id using the module output
  cidr_block = "10.0.1.0/24"
}`,
        solution: `module "main_vpc" {
  source     = "./modules/vpc"
  cidr_block = "10.0.0.0/16"
  name       = "production"
}

resource "aws_subnet" "public" {
  vpc_id     = module.main_vpc.vpc_id
  cidr_block = "10.0.1.0/24"
}`,
      },
    },
    {
      id: 'terraform-6',
      title: 'Lesson 6: Real Infrastructure with AWS',
      content: `Let\'s put everything together and provision real AWS infrastructure. This lesson covers common resources, authentication, and best practices for production configurations.

AWS PROVIDER SETUP

  terraform {
    required_providers {
      aws = {
        source  = "hashicorp/aws"
        version = "~> 5.0"
      }
    }
  }

  provider "aws" {
    region = var.region
  }

AUTHENTICATION

Terraform uses the same credentials as the AWS CLI. Options in order of preference:
  1. IAM role on the EC2 instance or Lambda (best for CI/CD)
  2. Environment variables: AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY
  3. Shared credentials file: ~/.aws/credentials
  4. Never hardcode credentials in .tf files

COMMON AWS RESOURCES

VPC and networking:
  resource "aws_vpc" "main" { cidr_block = "10.0.0.0/16" }
  resource "aws_subnet" "public" { vpc_id = aws_vpc.main.id; cidr_block = "10.0.1.0/24" }
  resource "aws_internet_gateway" "main" { vpc_id = aws_vpc.main.id }

Security group:
  resource "aws_security_group" "web" {
    name   = "web-sg"
    vpc_id = aws_vpc.main.id
    ingress {
      from_port   = 80
      to_port     = 80
      protocol    = "tcp"
      cidr_blocks = ["0.0.0.0/0"]
    }
    egress {
      from_port   = 0
      to_port     = 0
      protocol    = "-1"
      cidr_blocks = ["0.0.0.0/0"]
    }
  }

EC2 instance:
  resource "aws_instance" "web" {
    ami                    = data.aws_ami.ubuntu.id
    instance_type          = var.instance_type
    subnet_id              = aws_subnet.public.id
    vpc_security_group_ids = [aws_security_group.web.id]
    tags                   = local.common_tags
  }

S3 bucket:
  resource "aws_s3_bucket" "app" {
    bucket = "${var.project}-${var.environment}-assets"
    tags   = local.common_tags
  }

RDS database:
  resource "aws_db_instance" "main" {
    identifier        = "${var.project}-db"
    engine            = "postgres"
    engine_version    = "15"
    instance_class    = "db.t3.micro"
    allocated_storage = 20
    db_name           = "appdb"
    username          = var.db_username
    password          = var.db_password
    skip_final_snapshot = true
    tags              = local.common_tags
  }

TAGGING STRATEGY

Use locals to apply consistent tags to every resource:

  locals {
    common_tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
      Owner       = "platform-team"
    }
  }

COST ESTIMATION

Before applying, estimate costs with Infracost:
  infracost breakdown --path .

Or use the Terraform Cloud cost estimation feature. Always run a cost estimate before applying to production.

COMPLETE EXAMPLE STRUCTURE

  infra/
    main.tf         — VPC, subnets, EC2, RDS, S3
    providers.tf    — required_providers and provider blocks
    variables.tf    — all input variable declarations
    outputs.tf      — IP addresses, ARNs, URLs
    locals.tf       — common_tags and computed values
    terraform.tfvars — environment-specific values (gitignored for production)

NEXT STEPS

After this module, explore:
  - Terraform Cloud for remote runs and drift detection
  - Terragrunt for DRY multi-environment configurations
  - GitHub Actions CI/CD pipeline for automated infrastructure changes`,
      quiz: [
        {
          question: 'What is the recommended way to authenticate Terraform with AWS in a CI/CD pipeline?',
          options: [
            'Hardcode AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY in the .tf files',
            'Store credentials in terraform.tfvars and commit it to the repository',
            'Use an IAM role attached to the CI/CD runner or machine',
            'Create a dedicated IAM user with AdministratorAccess and store the key in the config',
          ],
          answer: 2,
        },
        {
          question: 'You have an aws_instance resource that depends on an aws_security_group. How does Terraform know to create the security group first?',
          options: [
            'You must add a depends_on argument to every resource that has dependencies',
            'Terraform automatically infers the dependency from the reference aws_security_group.web.id used in the instance',
            'Resources are always created alphabetically, so security groups come before instances',
            'You must list resources in the correct order in your .tf file',
          ],
          answer: 1,
        },
        {
          question: 'You need a consistent set of tags on every resource in your configuration. What is the best way to manage this?',
          options: [
            'Copy-paste the tags block into every resource individually',
            'Use a locals block to define common_tags and reference local.common_tags in each resource',
            'Create a "tags" resource type that all other resources inherit from',
            'Set tags at the provider level only — they cannot be set per-resource',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a locals block that defines common_tags with three tags: Project set to var.project, Environment set to var.environment, and ManagedBy set to the string "terraform". Then write an aws_s3_bucket resource that uses local.common_tags for its tags attribute.',
        starterCode: `# locals block with common_tags
# Project = var.project
# Environment = var.environment
# ManagedBy = "terraform"


# aws_s3_bucket resource that uses local.common_tags
`,
        solution: `locals {
  common_tags = {
    Project     = var.project
    Environment = var.environment
    ManagedBy   = "terraform"
  }
}

resource "aws_s3_bucket" "app" {
  bucket = "my-app-bucket"
  tags   = local.common_tags
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = terraformModule;
if (typeof window !== 'undefined') window.terraformModule = terraformModule;
