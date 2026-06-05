# Kubernetes Deployment Files

These manifests deploy the car rental MERN app to a self-managed Kubernetes cluster.

## Files

- `namespace.yaml` creates a separate namespace named `car-rental`.
- `backend-secret.example.yaml` is a template for the MongoDB connection string.
- `backend-deployment.yaml` runs the Express backend pods.
- `backend-service.yaml` exposes the backend on NodePort `30050`.
- `frontend-deployment.yaml` runs the React/Nginx frontend pods.
- `frontend-service.yaml` exposes the frontend on NodePort `30080`.

## Before Applying

Replace this in both deployment files:

```text
YOUR_DOCKERHUB_USERNAME
```

with your Docker Hub username.

Also update the image tag if you are not using `v1`.

## Create The Secret

Do not put the real MongoDB URI in GitHub.

For actual deployment, create the secret with a command:

```bash
kubectl apply -f k8s/namespace.yaml
kubectl create secret generic backend-secret \
  --from-literal=MONGODB_URI="mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/new-car-rental" \
  -n car-rental
```

Use MongoDB Atlas for cloud deployment. Localhost MongoDB will not work inside Kubernetes on AWS.

## Apply The App

```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
```

## Check Deployment

```bash
kubectl get pods -n car-rental
kubectl get svc -n car-rental
kubectl rollout status deployment/backend -n car-rental
kubectl rollout status deployment/frontend -n car-rental
```

## Open The App

Frontend:

```text
http://WORKER_PUBLIC_IP:30080
```

Backend health:

```text
http://WORKER_PUBLIC_IP:30050/api/health
```

## Important Frontend API URL Note

The React app runs in the user's browser. If it was built with:

```text
http://localhost:5000/api
```

then it will not call the backend correctly from AWS.

For this NodePort setup, rebuild the frontend image with:

```text
VITE_API_URL=http://WORKER_PUBLIC_IP:30050/api
```

Then push the new frontend image and update `frontend-deployment.yaml`.

Later, a better company-style setup is to use Nginx Ingress or an Nginx reverse proxy so the frontend can call `/api` instead of a hardcoded backend IP.
