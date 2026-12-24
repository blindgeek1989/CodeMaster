'use strict';

const kubernetesModule = {
  id: 'kubernetes',
  title: 'Kubernetes (K8s)',
  description: 'Kubernetes is the industry-standard platform for deploying, scaling, and managing containerised applications. It automates deployment, scaling, self-healing, and rolling updates. If your app runs in Docker, Kubernetes manages it at scale.',
  objectives: [
    'Understand the Kubernetes architecture: control plane components and worker nodes',
    'Create and manage Pods, Deployments, and ReplicaSets using kubectl and YAML manifests',
    'Expose applications with Services (ClusterIP, NodePort, LoadBalancer) and Ingress',
    'Store configuration in ConfigMaps and sensitive data in Secrets',
    'Organise workloads with Namespaces and enforce resource limits with ResourceQuota',
    'Package and deploy applications with Helm charts',
    'Understand rolling updates, rollbacks, and health checks',
    'Set up a local Kubernetes cluster for development with minikube or kind',
  ],
  goals: [
    'Write a Deployment manifest and apply it with kubectl apply -f',
    'Scale a Deployment to 3 replicas and watch Pods restart after deleting one',
    'Expose a Deployment with a LoadBalancer Service and curl its endpoint',
    'Store a database password in a Secret and mount it as an environment variable',
    'Create a Namespace for a staging environment and apply a ResourceQuota to it',
    'Install an application from a public Helm chart with custom values',
    'Roll back a Deployment to a previous revision with kubectl rollout undo',
    'Inspect a failing Pod with kubectl describe and kubectl logs',
  ],
  lessons: [
    {
      id: 'kubernetes-1',
      title: 'Lesson 1: What Is Kubernetes?',
      content: `Kubernetes (often abbreviated K8s) is an open-source container orchestration platform originally developed by Google. It automates the deployment, scaling, and operation of containerised workloads. If Docker packages your application into containers, Kubernetes decides where and how to run them across a fleet of machines.

WHY KUBERNETES?

Before orchestration, teams deployed containers by hand: SSH into a server, pull the image, run a docker run command. This works for one server but falls apart at scale. Kubernetes solves:

  Self-healing — if a container crashes, K8s restarts it automatically.
  Scaling — add or remove instances in seconds based on CPU or HTTP traffic.
  Rolling updates — deploy new versions with zero downtime; roll back instantly if something breaks.
  Service discovery — containers find each other by name, not by IP address (which changes on restart).
  Resource packing — K8s fits containers onto nodes efficiently, reducing infrastructure cost.

ARCHITECTURE — CONTROL PLANE

The control plane is the brain. It runs on dedicated nodes and makes global decisions about the cluster.

  API server       — the front door. Every kubectl command and every component talks to it.
  etcd             — a distributed key-value store. Holds the entire cluster state.
  Scheduler        — watches for new Pods with no assigned node and picks the best fit.
  Controller manager — runs controllers (loops that reconcile desired state with actual state).

ARCHITECTURE — WORKER NODES

Worker nodes run your application Pods.

  kubelet          — an agent on each node. Talks to the API server and starts/stops containers.
  kube-proxy       — manages network rules so traffic reaches the right Pod.
  Container runtime — runs the containers (containerd is the standard; Docker used to be used).

KUBECTL

kubectl is the command-line tool for every Kubernetes operation.

  kubectl get pods                   — list running Pods
  kubectl get nodes                  — list cluster nodes and their status
  kubectl apply -f manifest.yaml     — create or update resources from a file
  kubectl delete -f manifest.yaml    — delete resources described in a file
  kubectl describe pod my-pod        — detailed info about a Pod (events, conditions)
  kubectl logs my-pod                — stdout/stderr from a Pod's container
  kubectl exec -it my-pod -- bash    — open a shell inside a running container

LOCAL DEVELOPMENT

You do not need a cloud account to learn Kubernetes.

  minikube   — runs a single-node cluster inside a VM or Docker on your laptop. Install with: minikube start
  kind       — Kubernetes IN Docker. Creates clusters as Docker containers. Fast and lightweight.

CLOUD PROVIDERS

  GKE (Google Kubernetes Engine)
  EKS (Amazon Elastic Kubernetes Service)
  AKS (Azure Kubernetes Service)

All managed: they run the control plane for you; you only pay for worker nodes.`,
      quiz: [
        {
          question: 'What problem does Kubernetes solve that running docker run on a single server does not?',
          options: [
            'Kubernetes makes containers start faster on a single machine',
            'Kubernetes orchestrates containers across multiple machines with self-healing, scaling, and rolling updates',
            'Kubernetes replaces Docker and uses a different image format',
            'Kubernetes provides a graphical UI for managing containers',
          ],
          answer: 1,
        },
        {
          question: 'Which control plane component stores the entire cluster state?',
          options: ['The API server', 'The Scheduler', 'etcd', 'The Controller Manager'],
          answer: 2,
        },
        {
          question: 'What does the kubelet do?',
          options: [
            'Routes network traffic between Pods',
            'Schedules new Pods onto the best-fit node',
            'Runs as an agent on each worker node and starts or stops containers based on instructions from the API server',
            'Stores configuration and secret values for running Pods',
          ],
          answer: 2,
        },
        {
          question: 'You want to view the logs of a Pod named "api-server-7f9b". Which command is correct?',
          options: [
            'kubectl describe api-server-7f9b',
            'kubectl logs api-server-7f9b',
            'kubectl get logs pod/api-server-7f9b',
            'kubectl exec api-server-7f9b -- logs',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write the kubectl command to list all Pods in the cluster, then write the command to describe a Pod named "web-app-6d4b9".',
        starterCode: `# List all running Pods
kubectl get

# Describe the Pod named "web-app-6d4b9"
kubectl `,
        solution: `# List all running Pods
kubectl get pods

# Describe the Pod named "web-app-6d4b9"
kubectl describe pod web-app-6d4b9`,
      },
    },
    {
      id: 'kubernetes-2',
      title: 'Lesson 2: Pods, Deployments, and ReplicaSets',
      content: `A Pod is the smallest deployable unit in Kubernetes. It wraps one or more containers that share a network namespace and storage volumes. Most Pods contain a single container.

WHY NOT DEPLOY PODS DIRECTLY?

If you create a Pod manually and it crashes, it stays dead. Kubernetes does not restart it because there is nothing watching it. That is why you almost never create Pods directly in production — you use a Deployment instead.

REPLICASET

A ReplicaSet ensures that a specified number of identical Pod copies (replicas) are running at all times. If a Pod crashes, the ReplicaSet creates a new one. If you scale up, it adds Pods. If you scale down, it deletes excess Pods.

You rarely manage ReplicaSets directly — Deployments manage them for you.

DEPLOYMENT

A Deployment wraps a ReplicaSet and adds:

  Rolling updates   — when you change the image, it creates a new ReplicaSet and gradually moves traffic from old Pods to new ones.
  Rollback          — if the update breaks something, kubectl rollout undo brings the old ReplicaSet back.
  Revision history  — Kubernetes keeps previous ReplicaSets so you can roll back.

DEPLOYMENT MANIFEST

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
  labels:
    app: my-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: my-app
          image: nginx:1.25
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "250m"
              memory: "256Mi"

KEY FIELDS
  replicas       — how many Pod copies to maintain
  selector       — how the Deployment finds "its" Pods (must match template labels)
  template       — the Pod spec used when creating new Pods
  image          — the container image (always pin a version tag, not :latest in production)
  resources      — requests (guaranteed) and limits (maximum allowed)

APPLYING AND MANAGING

  kubectl apply -f deployment.yaml        — create or update the Deployment
  kubectl get deployments                 — list all Deployments and their status
  kubectl get pods                        — see the Pods the Deployment created
  kubectl scale deployment my-app --replicas=5   — scale to 5 Pods
  kubectl rollout status deployment/my-app       — watch a rolling update
  kubectl rollout undo deployment/my-app         — roll back to the previous version
  kubectl set image deployment/my-app my-app=nginx:1.26   — trigger a rolling update

HEALTH CHECKS

  livenessProbe  — if this fails, Kubernetes restarts the container
  readinessProbe — if this fails, the Pod is removed from Service load balancing until it recovers`,
      quiz: [
        {
          question: 'Why should you use a Deployment instead of creating a Pod directly?',
          options: [
            'Pods cannot run without a Deployment wrapping them',
            'A Deployment ensures that the desired number of replicas are always running and handles rolling updates and rollbacks',
            'Pods created directly cannot be accessed through a Service',
            'Deployments run containers faster than raw Pods',
          ],
          answer: 1,
        },
        {
          question: 'What does the selector.matchLabels field in a Deployment do?',
          options: [
            'It sets the labels that the Deployment\'s own metadata will carry',
            'It filters which nodes in the cluster the Pods are scheduled onto',
            'It tells the Deployment which Pods belong to it, so it knows which ones to manage',
            'It defines the Docker image that will run inside the Pod',
          ],
          answer: 2,
        },
        {
          question: 'You update a Deployment\'s image and the new Pods are crashing on startup. Which command rolls back to the previous working version?',
          options: [
            'kubectl rollout restart deployment/my-app',
            'kubectl rollout undo deployment/my-app',
            'kubectl delete deployment my-app',
            'kubectl scale deployment my-app --replicas=0',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a complete Kubernetes Deployment manifest that runs 2 replicas of nginx:latest, labels its Pods with app: webserver, and exposes containerPort 80.',
        starterCode: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: webserver
spec:
  replicas:
  selector:
    matchLabels:
      app:
  template:
    metadata:
      labels:
        app:
    spec:
      containers:
        - name: webserver
          image:
          ports:
            - containerPort:`,
        solution: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: webserver
spec:
  replicas: 2
  selector:
    matchLabels:
      app: webserver
  template:
    metadata:
      labels:
        app: webserver
    spec:
      containers:
        - name: webserver
          image: nginx:latest
          ports:
            - containerPort: 80`,
      },
    },
    {
      id: 'kubernetes-3',
      title: 'Lesson 3: Services and Networking',
      content: `Pods are ephemeral. They start, crash, get rescheduled, and each time they get a new IP address. You cannot rely on Pod IPs for communication. A Service gives a stable network identity to a set of Pods.

HOW SERVICES WORK

A Service uses a label selector to find matching Pods and load-balances traffic across them. The Service itself gets a stable IP (the ClusterIP) and a DNS name inside the cluster.

SERVICE TYPES

  ClusterIP (default)
    Accessible only from within the cluster.
    Use it for internal communication between services — for example, your API server calling your database.
    apiVersion: v1
    kind: Service
    metadata:
      name: db-service
    spec:
      selector:
        app: postgres
      ports:
        - port: 5432
          targetPort: 5432

  NodePort
    Opens a port (30000-32767) on every node in the cluster.
    Traffic to nodeIP:nodePort reaches the Pods.
    Use for local development or when you do not have a cloud load balancer.
    spec:
      type: NodePort
      ports:
        - port: 80
          targetPort: 80
          nodePort: 30080

  LoadBalancer
    Provisions a cloud load balancer (AWS ELB, GCP Load Balancer, Azure LB).
    Gets a public IP address automatically.
    Use for production external traffic.
    spec:
      type: LoadBalancer
      ports:
        - port: 80
          targetPort: 3000

INGRESS

An Ingress is an HTTP/HTTPS routing layer. Instead of one LoadBalancer per Service, one Ingress controller handles all external HTTP traffic and routes based on hostname or path.

  apiVersion: networking.k8s.io/v1
  kind: Ingress
  metadata:
    name: my-ingress
  spec:
    rules:
      - host: api.myapp.com
        http:
          paths:
            - path: /
              pathType: Prefix
              backend:
                service:
                  name: api-service
                  port:
                    number: 80
      - host: app.myapp.com
        http:
          paths:
            - path: /
              pathType: Prefix
              backend:
                service:
                  name: frontend-service
                  port:
                    number: 80

CLUSTER DNS

Every Service automatically gets a DNS name:
  servicename.namespace.svc.cluster.local

Inside a Pod in the same namespace, you can reach a Service by its short name:
  http://api-service   (resolves to api-service.default.svc.cluster.local)

NETWORKPOLICY

By default, all Pods can talk to all other Pods. A NetworkPolicy restricts this — for example, only allowing the API Pod to reach the database Pod and denying all other traffic to the database.`,
      quiz: [
        {
          question: 'Why do you need a Service in front of your Pods instead of calling Pods directly by IP?',
          options: [
            'Pods cannot receive network traffic without a Service in front of them',
            'Pod IP addresses change every time a Pod restarts, but a Service provides a stable IP and DNS name',
            'Services are required by Kubernetes and must be created before any Pod',
            'Without a Service, Pods cannot pull their container images',
          ],
          answer: 1,
        },
        {
          question: 'Which Service type provisions a cloud load balancer with a public IP address?',
          options: ['ClusterIP', 'NodePort', 'LoadBalancer', 'ExternalName'],
          answer: 2,
        },
        {
          question: 'You have an api-service in the "staging" namespace. What is its full DNS name inside the cluster?',
          options: [
            'api-service.cluster.local',
            'api-service.staging.svc.cluster.local',
            'staging.api-service.kubernetes.io',
            'api-service.svc.staging.local',
          ],
          answer: 1,
        },
        {
          question: 'What advantage does an Ingress provide over giving every Service its own LoadBalancer?',
          options: [
            'Ingress is faster than LoadBalancer because it skips the DNS lookup',
            'One Ingress controller routes all HTTP traffic by host or path, reducing the number of cloud load balancers (and their cost)',
            'Ingress supports TCP traffic while LoadBalancer only supports HTTP',
            'Ingress automatically creates TLS certificates for every Service',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Kubernetes Service manifest of type LoadBalancer that selects Pods labelled app: myapp and routes external port 80 to container port 8080.',
        starterCode: `apiVersion: v1
kind: Service
metadata:
  name: myapp-service
spec:
  type:
  selector:
    app:
  ports:
    - port:
      targetPort:`,
        solution: `apiVersion: v1
kind: Service
metadata:
  name: myapp-service
spec:
  type: LoadBalancer
  selector:
    app: myapp
  ports:
    - port: 80
      targetPort: 8080`,
      },
    },
    {
      id: 'kubernetes-4',
      title: 'Lesson 4: ConfigMaps and Secrets',
      content: `Hardcoding configuration values or passwords into container images is bad practice. If the value changes, you have to rebuild and redeploy the image. If you commit the image to a public registry, you expose secrets. Kubernetes solves this with ConfigMaps (for ordinary config) and Secrets (for sensitive data).

CONFIGMAP

A ConfigMap stores key-value pairs that are not sensitive: API endpoint URLs, feature flag names, log levels, file contents.

  apiVersion: v1
  kind: ConfigMap
  metadata:
    name: app-config
  data:
    LOG_LEVEL: "info"
    API_URL: "https://api.example.com"
    MAX_CONNECTIONS: "100"

USING A CONFIGMAP AS ENVIRONMENT VARIABLES

  spec:
    containers:
      - name: my-app
        image: my-app:1.0
        env:
          - name: LOG_LEVEL
            valueFrom:
              configMapKeyRef:
                name: app-config
                key: LOG_LEVEL

Or load every key at once with envFrom:

  envFrom:
    - configMapRef:
        name: app-config

USING A CONFIGMAP AS A MOUNTED FILE

  volumeMounts:
    - name: config-vol
      mountPath: /etc/config
  volumes:
    - name: config-vol
      configMap:
        name: app-config

This creates a file at /etc/config/LOG_LEVEL with value "info", and so on for each key.

SECRET

A Secret is like a ConfigMap but for sensitive values: passwords, API keys, TLS certificates, OAuth tokens. Secret values are base64-encoded in the manifest (not encrypted at rest by default; use a secrets store or encrypted etcd for real security).

  apiVersion: v1
  kind: Secret
  metadata:
    name: db-secret
  type: Opaque
  data:
    DB_PASSWORD: cGFzc3dvcmQxMjM=   # base64 of "password123"
    DB_USER: YWRtaW4=                # base64 of "admin"

Encode a value: echo -n "password123" | base64
Decode a value: echo "cGFzc3dvcmQxMjM=" | base64 --decode

USING A SECRET AS ENVIRONMENT VARIABLES

  env:
    - name: DB_PASSWORD
      valueFrom:
        secretKeyRef:
          name: db-secret
          key: DB_PASSWORD

SECRET TYPES

  Opaque               — arbitrary key-value data (most common)
  kubernetes.io/tls    — TLS certificate and key (used by Ingress)
  kubernetes.io/dockerconfigjson  — credentials to pull images from a private registry

BEST PRACTICES

  Never commit Secret manifests with real values to version control.
  Use an external secrets manager (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault) in production, with an operator like external-secrets to sync values into Kubernetes Secrets automatically.
  Enable etcd encryption at rest so stored Secrets are encrypted on disk.`,
      quiz: [
        {
          question: 'What is the main difference between a ConfigMap and a Secret in Kubernetes?',
          options: [
            'ConfigMaps hold string values; Secrets hold binary files only',
            'ConfigMaps are for non-sensitive configuration data; Secrets are for sensitive data like passwords and tokens',
            'Secrets can only be mounted as files; ConfigMaps can only be used as environment variables',
            'ConfigMaps are cluster-wide; Secrets are namespace-scoped',
          ],
          answer: 1,
        },
        {
          question: 'You have a Secret named "db-secret" with a key "DB_PASSWORD". Which YAML snippet correctly injects it as an environment variable?',
          options: [
            'env:\n  - name: DB_PASSWORD\n    value: db-secret.DB_PASSWORD',
            'env:\n  - name: DB_PASSWORD\n    valueFrom:\n      secretKeyRef:\n        name: db-secret\n        key: DB_PASSWORD',
            'envFrom:\n  - secret: db-secret\n    key: DB_PASSWORD',
            'env:\n  - name: DB_PASSWORD\n    configMapKeyRef:\n      name: db-secret\n        key: DB_PASSWORD',
          ],
          answer: 1,
        },
        {
          question: 'Why should you not commit a Kubernetes Secret manifest with real credentials to version control?',
          options: [
            'Kubernetes will refuse to apply a Secret that was committed to git',
            'Secret values are base64-encoded, not encrypted, so anyone with repo access can decode them trivially',
            'Version control systems automatically delete Secret files for security reasons',
            'Secret manifests use a binary format that cannot be stored in git',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Kubernetes Secret manifest of type Opaque named "api-secret" with two keys: API_KEY (value: supersecret) and API_URL (value: https://api.example.com). Then write the env section that injects API_KEY into a container as an environment variable.',
        starterCode: `# Secret manifest
apiVersion: v1
kind: Secret
metadata:
  name:
type:
data:
  API_KEY:
  API_URL:

# Env variable injection snippet
env:
  - name: API_KEY
    valueFrom:
      secretKeyRef:
        name:
        key:`,
        solution: `# Secret manifest
apiVersion: v1
kind: Secret
metadata:
  name: api-secret
type: Opaque
data:
  API_KEY: c3VwZXJzZWNyZXQ=
  API_URL: aHR0cHM6Ly9hcGkuZXhhbXBsZS5jb20=

# Env variable injection snippet
env:
  - name: API_KEY
    valueFrom:
      secretKeyRef:
        name: api-secret
        key: API_KEY`,
      },
    },
    {
      id: 'kubernetes-5',
      title: 'Lesson 5: Namespaces and Resource Management',
      content: `As a Kubernetes cluster grows, you need logical boundaries between teams, environments, or applications. Namespaces provide that separation. Resource management tools ensure no single workload monopolises cluster capacity.

NAMESPACES

A namespace is a virtual cluster within a cluster. Resources in one namespace are isolated from resources in another. You can apply security policies, resource quotas, and access controls per namespace.

Default namespaces:
  default      — where resources go if you do not specify a namespace
  kube-system  — Kubernetes internal components (DNS, proxy, etc.)
  kube-public  — readable by all users (rarely used)

Creating and using namespaces:
  kubectl create namespace staging
  kubectl apply -f deployment.yaml -n staging
  kubectl get pods -n staging
  kubectl get pods --all-namespaces          — see everything across all namespaces

RESOURCEQUOTA

A ResourceQuota limits the total resources that can be consumed in a namespace. This prevents one team from using all cluster CPU and memory.

  apiVersion: v1
  kind: ResourceQuota
  metadata:
    name: staging-quota
    namespace: staging
  spec:
    hard:
      pods: "20"
      requests.cpu: "4"
      requests.memory: 8Gi
      limits.cpu: "8"
      limits.memory: 16Gi

LIMITRANGE

A LimitRange sets default and maximum resource values per container. Without it, a developer could deploy a Pod with no resource limits, which could starve other Pods.

  apiVersion: v1
  kind: LimitRange
  metadata:
    name: container-limits
    namespace: staging
  spec:
    limits:
      - type: Container
        default:
          cpu: "200m"
          memory: "256Mi"
        defaultRequest:
          cpu: "100m"
          memory: "128Mi"
        max:
          cpu: "1"
          memory: "1Gi"

RESOURCE REQUESTS VS LIMITS

  requests   — the minimum guaranteed resources. The Scheduler uses this to place the Pod on a node that has enough capacity.
  limits     — the maximum the container can use. If a container exceeds its memory limit, it is killed (OOMKilled). If it exceeds its CPU limit, it is throttled.

Best practice: always set both requests and limits on every container.

HORIZONTALPODAUTOSCALER

An HPA automatically scales the number of Pod replicas based on observed CPU utilisation (or custom metrics).

  kubectl autoscale deployment my-app --cpu-percent=70 --min=2 --max=10

This creates an HPA that keeps CPU below 70% by scaling between 2 and 10 replicas.`,
      quiz: [
        {
          question: 'You have a team working on a "staging" environment. They should not be able to see or affect production Pods. Which Kubernetes feature achieves this?',
          options: [
            'A LimitRange that restricts staging Pods to low CPU',
            'Namespaces — staging resources go in a "staging" namespace, production in "production"',
            'Labels — tag staging Pods with environment: staging and production Pods with environment: production',
            'ResourceQuota — apply a quota to staging so it cannot create too many Pods',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between resource requests and resource limits?',
          options: [
            'Requests are set by the developer; limits are set by the cluster admin',
            'Requests are the guaranteed minimum used for scheduling; limits are the maximum the container may use before being throttled or killed',
            'Requests apply to CPU only; limits apply to memory only',
            'Requests are enforced at the namespace level; limits are enforced at the Pod level',
          ],
          answer: 1,
        },
        {
          question: 'A Pod is killed with reason "OOMKilled". What does this mean?',
          options: [
            'The Pod exceeded its CPU limit and was throttled until it stopped',
            'The Pod was deleted by a ResourceQuota because the namespace was over its Pod count limit',
            'The container exceeded its memory limit and the kernel killed it to protect the node',
            'The Pod failed its liveness probe three times in a row',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a ResourceQuota manifest for the "production" namespace that limits it to a maximum of 50 Pods, 10 CPUs of requests, and 20Gi of memory requests.',
        starterCode: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: production-quota
  namespace:
spec:
  hard:
    pods:
    requests.cpu:
    requests.memory:`,
        solution: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: production-quota
  namespace: production
spec:
  hard:
    pods: "50"
    requests.cpu: "10"
    requests.memory: 20Gi`,
      },
    },
    {
      id: 'kubernetes-6',
      title: 'Lesson 6: Helm Charts',
      content: `Kubernetes manifests get repetitive fast. A real application might have a Deployment, a Service, a ConfigMap, an Ingress, a Secret, a ServiceAccount, and an HPA — all with values that need to change between dev, staging, and production. Helm is the package manager for Kubernetes that solves this.

WHAT IS HELM?

Helm packages Kubernetes manifests into a "chart" — a directory of templated YAML files with a central values.yaml that controls all the variable parts. You install, upgrade, and roll back releases with simple commands.

  helm install my-release ./my-chart           — install a chart
  helm upgrade my-release ./my-chart           — upgrade an existing release
  helm rollback my-release 1                   — roll back to revision 1
  helm uninstall my-release                    — delete everything the chart created
  helm list                                    — list installed releases

CHART STRUCTURE

  my-chart/
    Chart.yaml        — chart metadata (name, version, description)
    values.yaml       — default configuration values
    templates/        — Kubernetes manifests with Go template directives
      deployment.yaml
      service.yaml
      ingress.yaml
      _helpers.tpl    — reusable template snippets

CHART.YAML

  apiVersion: v2
  name: my-app
  description: A Helm chart for my application
  type: application
  version: 0.1.0
  appVersion: "1.2.3"

VALUES.YAML

  replicaCount: 2
  image:
    repository: my-org/my-app
    tag: "1.2.3"
    pullPolicy: IfNotPresent
  service:
    type: LoadBalancer
    port: 80
  resources:
    requests:
      cpu: 100m
      memory: 128Mi

USING VALUES IN TEMPLATES

In templates/, you reference values with {{ .Values.xxx }}:

  replicas: {{ .Values.replicaCount }}
  image: {{ .Values.image.repository }}:{{ .Values.image.tag }}

OVERRIDING VALUES

  helm install my-release ./my-chart --set replicaCount=5
  helm install my-release ./my-chart -f production-values.yaml

The -f flag loads a whole values file, which is the standard way to manage environment differences.

USING PUBLIC CHARTS

ArtifactHub (artifacthub.io) is the official Helm chart repository index. Install well-known applications in one command:

  helm repo add bitnami https://charts.bitnami.com/bitnami
  helm repo update
  helm install my-postgres bitnami/postgresql --set auth.postgresPassword=secret

HELMFILE

Helmfile manages multiple charts as a single declarative file, great for deploying an entire environment (API + database + cache) with one command: helmfile apply.`,
      quiz: [
        {
          question: 'What problem does Helm solve that plain kubectl apply -f does not?',
          options: [
            'Helm can apply manifests faster because it batches API calls',
            'Helm packages manifests as reusable, versioned charts with configurable values, making it easy to deploy the same application to different environments with different settings',
            'Helm automatically generates YAML manifests from Docker images',
            'Helm provides a graphical dashboard for managing cluster resources',
          ],
          answer: 1,
        },
        {
          question: 'In a Helm chart template, how do you reference the replicaCount key from values.yaml?',
          options: [
            '$(values.replicaCount)',
            '${{ values.replicaCount }}',
            '{{ .Values.replicaCount }}',
            '{{ values["replicaCount"] }}',
          ],
          answer: 2,
        },
        {
          question: 'You need to deploy the same chart to staging (1 replica) and production (3 replicas) without changing Chart.yaml. What is the best approach?',
          options: [
            'Create two separate charts, one for staging and one for production',
            'Edit values.yaml before each deployment to change replicaCount',
            'Use separate values files (staging-values.yaml, production-values.yaml) and pass them with helm install -f',
            'Deploy with helm install twice and use --set replicaCount on the second run',
          ],
          answer: 2,
        },
        {
          question: 'Which command installs a chart and names the release "my-db"?',
          options: [
            'helm apply my-db ./my-chart',
            'helm deploy my-db ./my-chart',
            'helm install my-db ./my-chart',
            'helm create my-db ./my-chart',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a minimal Chart.yaml for a Helm chart named "notes-api" at version 0.2.0 with appVersion "2.1.0", then write a values.yaml snippet with replicaCount set to 3 and an image block with repository "my-org/notes-api" and tag "2.1.0".',
        starterCode: `# Chart.yaml
apiVersion: v2
name:
description: Helm chart for the Notes API
type: application
version:
appVersion:

---
# values.yaml
replicaCount:
image:
  repository:
  tag:`,
        solution: `# Chart.yaml
apiVersion: v2
name: notes-api
description: Helm chart for the Notes API
type: application
version: 0.2.0
appVersion: "2.1.0"

---
# values.yaml
replicaCount: 3
image:
  repository: my-org/notes-api
  tag: "2.1.0"`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = kubernetesModule;
if (typeof window !== 'undefined') window.kubernetesModule = kubernetesModule;
